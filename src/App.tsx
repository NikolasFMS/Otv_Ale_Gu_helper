import React, { useCallback, useEffect, useState } from 'react';
import { DEFAULT_CARDS, TOTAL_QUESTIONS, type QuizCard } from './data/cards';
import { TRANSLATIONS } from './i18n/translations';
import type {
  AppSettings,
  BidDirection,
  BidEntry,
  ChallengeOutcome,
  GameMode,
  GameSession,
  HistoryItem,
  Player,
  PlayerProfile,
  ScreenId,
} from './types/game';
import {
  loadHistory,
  loadSavedPlayers,
  loadSession,
  loadSettings,
  loadUsedQuestions,
  reinstallAppPreservingSaves,
  resetHistoryAndDeck,
  saveHistory,
  savePlayerProfiles,
  saveSession,
  saveSettings,
  saveUsedQuestions,
} from './utils/storage';
import { soundEngine } from './utils/audio';
import { haptics } from './utils/haptics';
import { wakeLockManager } from './utils/wakeLock';
import { AppHeader } from './components/AppHeader';
import { ConfirmModal } from './components/ConfirmModal';
import { SettingsModal } from './components/SettingsModal';
import { HomeScreen } from './screens/HomeScreen';
import { SetupPlayersScreen } from './screens/SetupPlayersScreen';
import { SetupModeScreen } from './screens/SetupModeScreen';
import { CategorySelectScreen } from './screens/CategorySelectScreen';
import { QuestionSelectScreen } from './screens/QuestionSelectScreen';
import { BiddingScreen } from './screens/BiddingScreen';
import { VerdictHoldScreen } from './screens/VerdictHoldScreen';
import { ResolvedScreen } from './screens/ResolvedScreen';
import { ScoreboardScreen } from './screens/ScoreboardScreen';
import { RoundOverScreen } from './screens/RoundOverScreen';

function pickCategoryDraft(
  usedQuestionKeys: string[],
  playedCardIds: number[]
): { draft: QuizCard[]; reshuffled: boolean; nextUsedKeys: string[] } {
  let workingUsed = usedQuestionKeys;
  let reshuffled = false;

  // Check cards that still have at least 1 unplayed question
  const cardsWithFresh = DEFAULT_CARDS.filter((card) =>
    card.questions.some((_, qIdx) => !workingUsed.includes(`${card.id}_${qIdx}`))
  );

  // If ALL 360 questions in the entire deck are exhausted, start a fresh cycle!
  if (cardsWithFresh.length === 0) {
    workingUsed = [];
    reshuffled = true;
  }

  const candidateCards = reshuffled ? DEFAULT_CARDS : cardsWithFresh;
  const freshAndUnplayedInMatch = candidateCards.filter(
    (c) => !playedCardIds.includes(c.id)
  );
  const pool =
    freshAndUnplayedInMatch.length >= 3 ? freshAndUnplayedInMatch : candidateCards;

  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return {
    draft: shuffled.slice(0, Math.min(3, shuffled.length)),
    reshuffled,
    nextUsedKeys: workingUsed,
  };
}

export const App: React.FC = () => {
  // Clean up ?reinstalled=... query param after a safe reinstall reload
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has('reinstalled')) {
      url.searchParams.delete('reinstalled');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }, []);

  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [savedProfiles, setSavedProfiles] = useState<PlayerProfile[]>(() =>
    loadSavedPlayers()
  );
  const [usedQuestionKeys, setUsedQuestionKeys] = useState<string[]>(() =>
    loadUsedQuestions()
  );
  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());

  // Restore saved session immediately on load (reload protection!)
  const [initialSession] = useState<GameSession | null>(() => loadSession());

  const [screen, setScreen] = useState<ScreenId>(() =>
    initialSession ? initialSession.screen : 'home'
  );
  const [navDir, setNavDir] = useState<'forward' | 'back'>('forward');
  const [hasSavedSession, setHasSavedSession] = useState<boolean>(() =>
    Boolean(initialSession)
  );

  const [gameMode, setGameMode] = useState<GameMode>(
    () => initialSession?.gameMode ?? 'normal'
  );
  const [players, setPlayers] = useState<Player[]>(
    () =>
      initialSession?.players ??
      savedProfiles.map((p) => ({ ...p, penalties: 0 }))
  );
  const [selectedCard, setSelectedCard] = useState<QuizCard | null>(
    () => initialSession?.selectedCard ?? null
  );
  const [playedCardIds, setPlayedCardIds] = useState<number[]>(
    () => initialSession?.playedCardIds ?? []
  );
  const [categoriesDraft, setCategoriesDraft] = useState<QuizCard[]>(
    () => initialSession?.categoriesDraft ?? []
  );
  const [reshuffledNotice, setReshuffledNotice] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(
    () => initialSession?.currentQuestionIndex ?? -1
  );
  const [questionsPlayedOnCard, setQuestionsPlayedOnCard] = useState<boolean[]>(
    () => initialSession?.questionsPlayedOnCard ?? [false, false, false, false, false, false]
  );
  const [bids, setBids] = useState<BidEntry[]>(() => initialSession?.bids ?? []);
  const [activeBidderIndex, setActiveBidderIndex] = useState<number>(
    () => initialSession?.activeBidderIndex ?? 0
  );
  const [bidDirection, setBidDirection] = useState<BidDirection>(
    () => initialSession?.bidDirection ?? 'up'
  );
  const [challengeOutcome, setChallengeOutcome] =
    useState<ChallengeOutcome | null>(() => initialSession?.challengeOutcome ?? null);

  // Timer state
  const [timerRemaining, setTimerRemaining] = useState<number>(
    () => initialSession?.timerRemaining ?? 30
  );
  const [timerRunning, setTimerRunning] = useState<boolean>(
    () => initialSession?.screen === 'bidding'
  );
  const [timerExpiredPlayer, setTimerExpiredPlayer] = useState<string | null>(null);

  // Modals
  const [showSettings, setShowSettings] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showDeleteSavedModal, setShowDeleteSavedModal] = useState(false);

  const t = TRANSLATIONS[settings.lang];

  // Sync audio, haptics, document lang, and Wake Lock with settings
  useEffect(() => {
    soundEngine.setEnabled(settings.sound);
    haptics.setEnabled(settings.haptics);
    document.documentElement.lang = settings.lang;
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    void wakeLockManager.setEnabled(settings.keepAwake);
    return () => {
      void wakeLockManager.release();
    };
  }, [settings.keepAwake]);

  // Helper to persist active game session whenever in an active (unfinished) game screen
  const isActiveMatchScreen =
    screen !== 'home' &&
    screen !== 'setup-players' &&
    screen !== 'setup-mode' &&
    screen !== 'round-over';

  useEffect(() => {
    if (!isActiveMatchScreen) return;
    const session: GameSession = {
      screen,
      gameMode,
      players,
      selectedCard,
      playedCardIds,
      categoriesDraft,
      currentQuestionIndex,
      questionsPlayedOnCard,
      bids,
      activeBidderIndex,
      bidDirection,
      challengeOutcome,
      timerRemaining,
      updatedAt: Date.now(),
    };
    saveSession(session);
    setHasSavedSession(true);
  }, [
    isActiveMatchScreen,
    screen,
    gameMode,
    players,
    selectedCard,
    playedCardIds,
    categoriesDraft,
    currentQuestionIndex,
    questionsPlayedOnCard,
    bids,
    activeBidderIndex,
    bidDirection,
    challengeOutcome,
    timerRemaining,
  ]);

  // Accidental reload protection during active match
  useEffect(() => {
    if (!isActiveMatchScreen) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isActiveMatchScreen]);

  const navigate = useCallback((next: ScreenId, direction: 'forward' | 'back' = 'forward') => {
    setNavDir(direction);
    setScreen(next);
  }, []);

  const findNextActiveBidder = useCallback(
    (fromIndex: number, roster: Player[], card: QuizCard | null): number => {
      const limit = card?.penalties || 4;
      let idx = fromIndex;
      for (let i = 0; i < roster.length; i++) {
        idx = (idx + 1) % roster.length;
        if (roster[idx].penalties < limit) return idx;
      }
      return (fromIndex + 1) % roster.length;
    },
    []
  );

  // Countdown timer effect on bidding screen
  useEffect(() => {
    if (screen !== 'bidding' || !timerRunning || showSettings || showExitModal || timerExpiredPlayer) {
      return;
    }

    const id = window.setInterval(() => {
      setTimerRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setTimerRunning(false);
          soundEngine.penalty();
          haptics.penalty();
          const currentP = players[activeBidderIndex];
          if (currentP) {
            setPlayers((list) =>
              list.map((p, idx) =>
                idx === activeBidderIndex ? { ...p, penalties: p.penalties + 1 } : p
              )
            );
            setTimerExpiredPlayer(currentP.name);
          }
          return 0;
        }
        if (prev <= 6) {
          soundEngine.tick(true);
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [
    screen,
    timerRunning,
    showSettings,
    showExitModal,
    timerExpiredPlayer,
    players,
    activeBidderIndex,
  ]);

  const recordQuestionPlayed = useCallback(
    (card: QuizCard, qIdx: number) => {
      const key = `${card.id}_${qIdx}`;
      const q = card.questions[qIdx];

      setUsedQuestionKeys((prev) => {
        if (prev.includes(key)) return prev;
        const next = [...prev, key];
        saveUsedQuestions(next);
        return next;
      });

      setHistory((prev) => {
        if (prev.some((h) => h.id === key)) return prev;
        const next: HistoryItem[] = [
          {
            id: key,
            cardId: card.id,
            category: card.category,
            questionIndex: qIdx,
            text: q.text,
            answer: q.answer,
            comment: q.comment,
            timestamp: Date.now(),
          },
          ...prev,
        ];
        saveHistory(next);
        return next;
      });
    },
    []
  );

  // Handlers
  const handleToggleLang = () => {
    soundEngine.tap();
    haptics.tap();
    setSettings((prev) => ({ ...prev, lang: prev.lang === 'ru' ? 'en' : 'ru' }));
  };

  const handleUpdateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleUpdateProfiles = (nextProfiles: PlayerProfile[]) => {
    setSavedProfiles(nextProfiles);
    savePlayerProfiles(nextProfiles);
  };

  const handleStartNewSetup = () => {
    soundEngine.tap();
    haptics.tap();
    navigate('setup-players', 'forward');
  };

  const handleContinueSaved = () => {
    soundEngine.tap();
    haptics.tap();
    const saved = loadSession();
    if (!saved) {
      setHasSavedSession(false);
      return;
    }
    setGameMode(saved.gameMode);
    setPlayers(saved.players);
    setSelectedCard(saved.selectedCard);
    setPlayedCardIds(saved.playedCardIds);
    setCategoriesDraft(saved.categoriesDraft);
    setCurrentQuestionIndex(saved.currentQuestionIndex);
    setQuestionsPlayedOnCard(saved.questionsPlayedOnCard);
    setBids(saved.bids);
    setActiveBidderIndex(saved.activeBidderIndex);
    setBidDirection(saved.bidDirection);
    setChallengeOutcome(saved.challengeOutcome);
    setTimerRemaining(saved.timerRemaining || 30);
    setTimerRunning(saved.screen === 'bidding');
    navigate(saved.screen, 'forward');
  };

  const handleConfirmDeleteSaved = () => {
    soundEngine.tap();
    haptics.tap();
    saveSession(null);
    setHasSavedSession(false);
    setShowDeleteSavedModal(false);
  };

  const handleConfirmExitToHome = () => {
    soundEngine.tap();
    haptics.tap();
    setTimerRunning(false);
    setShowExitModal(false);
    if (screen === 'round-over') {
      saveSession(null);
      setHasSavedSession(false);
    }
    navigate('home', 'back');
  };

  const handleLaunchGame = () => {
    soundEngine.challenge();
    haptics.bid();
    const freshPlayers: Player[] = savedProfiles.map((p) => ({
      ...p,
      penalties: 0,
    }));
    const { draft, reshuffled, nextUsedKeys } = pickCategoryDraft(
      usedQuestionKeys,
      []
    );
    if (reshuffled) {
      setUsedQuestionKeys(nextUsedKeys);
      saveUsedQuestions(nextUsedKeys);
    }
    setPlayers(freshPlayers);
    setPlayedCardIds([]);
    setSelectedCard(null);
    setCategoriesDraft(draft);
    setReshuffledNotice(reshuffled);
    setCurrentQuestionIndex(-1);
    setBids([]);
    setChallengeOutcome(null);
    navigate('category-select', 'forward');
  };

  const handleSelectCategory = (card: QuizCard) => {
    soundEngine.tap();
    haptics.tap();
    setSelectedCard(card);
    setPlayedCardIds((prev) => (prev.includes(card.id) ? prev : [...prev, card.id]));
    setReshuffledNotice(false);

    // Reset penalties for the new card round
    setPlayers((prev) => prev.map((p) => ({ ...p, penalties: 0 })));

    let playedMask = card.questions.map((_, idx) =>
      usedQuestionKeys.includes(`${card.id}_${idx}`)
    );
    if (playedMask.every(Boolean)) {
      playedMask = [false, false, false, false, false, false];
    }
    setQuestionsPlayedOnCard(playedMask);
    setCurrentQuestionIndex(-1);
    navigate('question-select', 'forward');
  };

  const handleSelectQuestion = (qIdx: number) => {
    if (!selectedCard || questionsPlayedOnCard[qIdx]) return;
    soundEngine.tap();
    haptics.tap();

    const limit = selectedCard.penalties || 4;
    const eligibleIndices = players
      .map((p, idx) => (p.penalties < limit ? idx : -1))
      .filter((idx) => idx >= 0);
    const starterIdx =
      eligibleIndices.length > 0
        ? eligibleIndices[Math.floor(Math.random() * eligibleIndices.length)]
        : 0;

    setCurrentQuestionIndex(qIdx);
    setBids([]);
    setBidDirection('up');
    setActiveBidderIndex(starterIdx);
    setTimerRemaining(30);
    setTimerRunning(true);
    recordQuestionPlayed(selectedCard, qIdx);
    navigate('bidding', 'forward');
  };

  const handleSubmitBid = (value: number) => {
    const active = players[activeBidderIndex];
    if (!active) return;
    soundEngine.bid();
    haptics.bid();

    setBids((prev) => [
      ...prev,
      {
        playerId: active.id,
        playerName: active.name,
        playerColor: active.color,
        value,
      },
    ]);
    setActiveBidderIndex((prev) => findNextActiveBidder(prev, players, selectedCard));
    setTimerRemaining(30);
    setTimerRunning(true);
  };

  const handleUndoBid = () => {
    if (bids.length === 0) return;
    soundEngine.tap();
    haptics.tap();
    const last = bids[bids.length - 1];
    const lastIdx = players.findIndex((p) => p.id === last.playerId);
    setBids((prev) => prev.slice(0, -1));
    if (lastIdx >= 0) setActiveBidderIndex(lastIdx);
    setTimerRemaining(30);
  };

  const handleToggleDirection = () => {
    soundEngine.tap();
    haptics.tap();
    setBidDirection((prev) => (prev === 'up' ? 'down' : 'up'));
  };

  const handleChallenge = () => {
    if (!selectedCard || currentQuestionIndex < 0 || bids.length === 0) return;
    setTimerRunning(false);
    soundEngine.challenge();
    haptics.bid();

    const challenger = players[activeBidderIndex];
    const lastBid = bids[bids.length - 1];
    const bidder = players.find((p) => p.id === lastBid.playerId);
    const q = selectedCard.questions[currentQuestionIndex];
    const actualAnswer = parseFloat(q.answer.replace(/\s+/g, '').replace(/,/g, '.'));

    let loserId: string | null = null;
    let loserName: string | null = null;
    let outcomeType: ChallengeOutcome['type'];

    if (bidDirection === 'up') {
      if (lastBid.value <= actualAnswer) {
        loserId = challenger.id;
        loserName = challenger.name;
        outcomeType = 'challenge-challenger-lost';
      } else {
        loserId = bidder?.id ?? lastBid.playerId;
        loserName = bidder?.name ?? lastBid.playerName;
        outcomeType = 'challenge-bidder-lost';
      }
    } else {
      if (lastBid.value >= actualAnswer) {
        loserId = challenger.id;
        loserName = challenger.name;
        outcomeType = 'challenge-challenger-lost';
      } else {
        loserId = bidder?.id ?? lastBid.playerId;
        loserName = bidder?.name ?? lastBid.playerName;
        outcomeType = 'challenge-bidder-lost';
      }
    }

    setChallengeOutcome({
      cardId: selectedCard.id,
      questionIndex: currentQuestionIndex,
      actualAnswer,
      actualAnswerRaw: q.answer,
      lastBidValue: lastBid.value,
      bidderName: bidder?.name ?? lastBid.playerName,
      challengerName: challenger.name,
      loserId,
      loserName,
      type: outcomeType,
      bidDirection,
      comment: q.comment,
      questionText: q.text,
      category: selectedCard.category,
    });

    navigate('verdict-hold', 'forward');
  };

  const handleExactMatch = () => {
    if (!selectedCard || currentQuestionIndex < 0 || bids.length === 0) return;
    setTimerRunning(false);
    soundEngine.challenge();
    haptics.bid();

    const challenger = players[activeBidderIndex];
    const lastBid = bids[bids.length - 1];
    const q = selectedCard.questions[currentQuestionIndex];
    const actualAnswer = parseFloat(q.answer.replace(/\s+/g, '').replace(/,/g, '.'));

    setChallengeOutcome({
      cardId: selectedCard.id,
      questionIndex: currentQuestionIndex,
      actualAnswer,
      actualAnswerRaw: q.answer,
      lastBidValue: lastBid.value,
      bidderName: lastBid.playerName,
      challengerName: challenger.name,
      loserId: null,
      loserName: null,
      type: 'exact-match',
      bidDirection,
      comment: q.comment,
      questionText: q.text,
      category: selectedCard.category,
    });

    navigate('verdict-hold', 'forward');
  };

  // Apply penalty/bonus right when Hold-to-Reveal finishes!
  const handleVerdictRevealed = () => {
    if (!challengeOutcome) return;

    if (challengeOutcome.type === 'exact-match') {
      const challenger = players[activeBidderIndex];
      if (challenger) {
        setPlayers((prev) =>
          prev.map((p) =>
            p.id === challenger.id
              ? { ...p, penalties: Math.max(0, p.penalties - 2) }
              : p
          )
        );
      }
    } else if (challengeOutcome.loserId) {
      setPlayers((prev) =>
        prev.map((p) =>
          p.id === challengeOutcome.loserId
            ? { ...p, penalties: p.penalties + 1 }
            : p
        )
      );
    }

    setQuestionsPlayedOnCard((prev) =>
      prev.map((flag, idx) => (idx === currentQuestionIndex ? true : flag))
    );

    navigate('resolved', 'forward');
  };

  const handleToScoreboard = () => {
    soundEngine.tap();
    haptics.tap();
    navigate('scoreboard', 'forward');
  };

  const willRoundEnd = (() => {
    if (!selectedCard) return false;
    const limit = selectedCard.penalties || 4;
    const survivors = players.filter((p) => p.penalties < limit);
    return survivors.length <= 1 || questionsPlayedOnCard.every(Boolean);
  })();

  const handleContinueFromScoreboard = () => {
    if (willRoundEnd) {
      soundEngine.victory();
      haptics.victory();
      saveSession(null);
      setHasSavedSession(false);
      navigate('round-over', 'forward');
    } else {
      soundEngine.tap();
      haptics.tap();
      navigate('question-select', 'back');
    }
  };

  const handleNextRoundFromOver = () => {
    soundEngine.tap();
    haptics.tap();
    const { draft, reshuffled, nextUsedKeys } = pickCategoryDraft(
      usedQuestionKeys,
      playedCardIds
    );
    if (reshuffled) {
      setUsedQuestionKeys(nextUsedKeys);
      saveUsedQuestions(nextUsedKeys);
    }
    setCategoriesDraft(draft);
    setReshuffledNotice(reshuffled);
    navigate('category-select', 'forward');
  };

  const handleResetDeck = () => {
    soundEngine.tap();
    haptics.tap();
    resetHistoryAndDeck();
    setUsedQuestionKeys([]);
    setHistory([]);
  };

  const handleTimerExpiredAck = () => {
    soundEngine.tap();
    setTimerExpiredPlayer(null);
    setActiveBidderIndex((prev) => findNextActiveBidder(prev, players, selectedCard));
    setTimerRemaining(30);
    setTimerRunning(true);
  };

  const screenAnimClass = navDir === 'forward' ? 'anim-forward' : 'anim-back';

  return (
    <div className="h-[100dvh] w-full bg-[#F8BB0B] sm:bg-[#FEF3C7] flex items-center justify-center sm:p-4 overflow-hidden">
      {/* Main Mobile App Frame (100% edge-to-edge on phones, crisp frame on desktop) */}
      <div className="w-full h-full sm:max-w-[430px] sm:h-[min(850px,calc(100dvh-32px))] bg-[#FFFBEB] sm:rounded-[32px] sm:border-[3px] sm:border-[#18222F] sm:shadow-[0_12px_0_#18222F] flex flex-col overflow-hidden relative">
        <AppHeader
          isHome={screen === 'home'}
          lang={settings.lang}
          onLogoClick={() => {
            soundEngine.tap();
            haptics.tap();
            setShowExitModal(true);
          }}
          onToggleLang={handleToggleLang}
          onOpenSettings={() => {
            soundEngine.tap();
            haptics.tap();
            setShowSettings(true);
          }}
        />

        {/* Animated Sequential Screen Host */}
        <main
          key={screen}
          className={`flex-1 min-h-0 flex flex-col overflow-hidden ${screenAnimClass}`}
        >
          {screen === 'home' && (
            <HomeScreen
              lang={settings.lang}
              hasSavedGame={hasSavedSession}
              onStartNew={handleStartNewSetup}
              onContinue={handleContinueSaved}
              onRequestDeleteSaved={() => {
                soundEngine.tap();
                haptics.tap();
                setShowDeleteSavedModal(true);
              }}
            />
          )}

          {screen === 'setup-players' && (
            <SetupPlayersScreen
              lang={settings.lang}
              players={savedProfiles}
              onChangePlayers={handleUpdateProfiles}
              onBack={() => {
                soundEngine.tap();
                navigate('home', 'back');
              }}
              onNext={() => {
                soundEngine.tap();
                haptics.tap();
                navigate('setup-mode', 'forward');
              }}
            />
          )}

          {screen === 'setup-mode' && (
            <SetupModeScreen
              lang={settings.lang}
              mode={gameMode}
              playerCount={savedProfiles.length}
              onSelectMode={setGameMode}
              onBack={() => {
                soundEngine.tap();
                navigate('setup-players', 'back');
              }}
              onLaunch={handleLaunchGame}
            />
          )}

          {screen === 'category-select' && (
            <CategorySelectScreen
              lang={settings.lang}
              draftCards={categoriesDraft}
              usedQuestionKeys={usedQuestionKeys}
              reshuffledNotice={reshuffledNotice}
              onSelectCard={handleSelectCategory}
            />
          )}

          {screen === 'question-select' && selectedCard && (
            <QuestionSelectScreen
              lang={settings.lang}
              card={selectedCard}
              questionsPlayedOnCard={questionsPlayedOnCard}
              players={players}
              onSelectQuestion={handleSelectQuestion}
            />
          )}

          {screen === 'bidding' &&
            selectedCard &&
            currentQuestionIndex >= 0 &&
            players[activeBidderIndex] && (
              <BiddingScreen
                lang={settings.lang}
                card={selectedCard}
                questionIndex={currentQuestionIndex}
                gameMode={gameMode}
                activePlayer={players[activeBidderIndex]}
                bids={bids}
                bidDirection={bidDirection}
                timerRemaining={timerRemaining}
                timerRunning={timerRunning}
                onToggleTimer={() => {
                  soundEngine.tap();
                  setTimerRunning((v) => !v);
                }}
                onResetTimer={() => {
                  soundEngine.tap();
                  setTimerRemaining(30);
                  setTimerRunning(true);
                }}
                onSubmitBid={handleSubmitBid}
                onUndoBid={handleUndoBid}
                onToggleDirection={handleToggleDirection}
                onChallenge={handleChallenge}
                onExactMatch={handleExactMatch}
              />
            )}

          {screen === 'verdict-hold' && challengeOutcome && (
            <VerdictHoldScreen
              lang={settings.lang}
              outcome={challengeOutcome}
              onRevealed={handleVerdictRevealed}
            />
          )}

          {screen === 'resolved' && challengeOutcome && (
            <ResolvedScreen
              lang={settings.lang}
              outcome={challengeOutcome}
              onContinue={handleToScoreboard}
            />
          )}

          {screen === 'scoreboard' && selectedCard && (
            <ScoreboardScreen
              lang={settings.lang}
              card={selectedCard}
              players={players}
              willEndRound={willRoundEnd}
              onContinue={handleContinueFromScoreboard}
            />
          )}

          {screen === 'round-over' && selectedCard && (
            <RoundOverScreen
              lang={settings.lang}
              card={selectedCard}
              players={players}
              onNextRound={handleNextRoundFromOver}
              onGoHome={() => {
                soundEngine.tap();
                haptics.tap();
                saveSession(null);
                setHasSavedSession(false);
                navigate('home', 'back');
              }}
            />
          )}
        </main>

        {/* Modals */}
        <SettingsModal
          open={showSettings}
          settings={settings}
          usedQuestionCount={usedQuestionKeys.length}
          history={history}
          onClose={() => setShowSettings(false)}
          onUpdateSettings={handleUpdateSettings}
          onResetDeck={handleResetDeck}
          onReinstall={reinstallAppPreservingSaves}
        />

        <ConfirmModal
          open={showExitModal}
          title={t.exitTitle}
          description={screen === 'round-over' ? t.exitFinishedDesc : t.exitDesc}
          confirmLabel={t.exitConfirm}
          cancelLabel={t.cancel}
          onConfirm={handleConfirmExitToHome}
          onCancel={() => setShowExitModal(false)}
        />

        <ConfirmModal
          open={showDeleteSavedModal}
          title={t.deleteSavedTitle}
          description={t.deleteSavedDesc}
          confirmLabel={t.deleteBtn}
          cancelLabel={t.cancel}
          danger
          onConfirm={handleConfirmDeleteSaved}
          onCancel={() => setShowDeleteSavedModal(false)}
        />

        <ConfirmModal
          open={Boolean(timerExpiredPlayer)}
          title={t.timerExpiredTitle}
          description={`${timerExpiredPlayer ?? ''} ${t.timerExpiredDesc}`}
          confirmLabel={t.ok}
          onConfirm={handleTimerExpiredAck}
        />
      </div>
    </div>
  );
};

export default App;
