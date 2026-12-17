import { getLocalizedCategory } from '../data/cardsEn';
import type { Language } from '../types/game';

export function localizeCategory(
  category: string,
  lang: Language,
  cardId?: number
): string {
  return getLocalizedCategory(cardId, category, lang);
}

export const TRANSLATIONS = {
  ru: {
    appName: 'Отвечает Александр Гусь',
    appTitleTop: 'Отвечает',
    appTitleMain: 'Александр Гусь',
    subtitle: 'Викторина на блеф, ставки и числовую интуицию',
    startGame: 'Начать игру',
    continueGame: 'Продолжить игру',
    deleteSavedTitle: 'Удалить текущую партию?',
    deleteSavedDesc: 'Прогресс активной партии будет удалён. Имена игроков и реестр сыгранных вопросов сохранятся.',
    deleteBtn: 'Удалить',
    cancel: 'Отмена',
    back: 'Назад',
    next: 'Далее',
    close: 'Закрыть',
    ok: 'Понятно',

    // Exit modal
    exitTitle: 'Выйти на главную?',
    exitDesc: 'Текущая партия автоматически сохранена. Вы сможете продолжить с этого же шага в любой момент.',
    exitFinishedDesc: 'Раунд уже завершён — выход на главную завершит текущую партию без сохранения.',
    exitConfirm: 'На главную',

    // Step 1: Players
    stepPlayersLabel: 'Шаг 1 из 2',
    playersTitle: 'Кто играет?',
    playersSubtitle: 'От 2 до 8 игроков · нажмите на имя, чтобы изменить',
    addPlayerPlaceholder: 'Имя нового игрока...',
    addPlayerBtn: 'Добавить',
    maxPlayersMsg: 'Максимум 8 игроков',
    minPlayersMsg: 'Нужно минимум 2 игрока',
    tapColorHint: 'Цвет',
    editNameHint: 'Редактировать имя',
    saveName: 'Сохранить',

    // Step 2: Mode
    stepModeLabel: 'Шаг 2 из 2',
    modeTitle: 'Выберите режим',
    modeNormal: 'Обычный',
    modeNormalDesc: 'Классические правила: ставки только растут («ВВЕРХ»). Проигравший в споре получает 1 штраф.',
    modeAdvanced: 'Продвинутый',
    modeAdvancedDesc: 'Можно сменить направление торгов на «ВНИЗ» и объявить «Точное попадание» (−2 штрафа).',
    launchBattle: 'Начать партию',

    // Step 3: Category select
    roundStep: 'Выбор темы',
    chooseCategoryTitle: 'Выберите карточку',
    deckRemaining: 'В колоде осталось',
    deckQuestionsOf: 'из',
    penaltyLimit: 'Лимит штрафов',
    questionsLeftOnCard: 'вопр.',
    deckReshuffled: 'Вся колода пройдена! Вопросы обновлены для нового круга.',

    // Step 4: Question select
    chooseQuestionTitle: 'Выберите вопрос',
    questionPlayed: 'Сыгран',
    activePenalties: 'Штрафы',

    // Step 5: Bidding
    directionUp: 'ВВЕРХ ↗',
    directionDown: 'ВНИЗ ↘',
    currentTurn: 'Ходит игрок',
    noBidsYet: 'Первая ставка',
    lastBidLabel: 'Текущая ставка',
    bidPlaceholder: 'Число...',
    placeBid: 'Ставка',
    challengeBtn: 'Отвечает Гусь!',
    challengeSub: 'Бросить вызов',
    switchToDown: 'На ВНИЗ ↘',
    switchToUp: 'На ВВЕРХ ↗',
    exactMatch: 'Точно! (−2)',
    undoBid: 'Отменить ставку',
    bidHistoryBtn: 'Ход торгов',
    bidHistoryEmpty: 'Ставок ещё не было',
    timerPause: 'Пауза',
    timerResume: 'Старт',
    timerExpiredTitle: 'Время вышло!',
    timerExpiredDesc: 'получает 1 штрафное очко. Ход переходит дальше.',
    errEnterNumber: 'Введите число',
    errMustBeHigher: 'Ставка должна быть строго больше',
    errMustBeLower: 'Ставка должна быть строго меньше',
    errNeedBidFirst: 'Сначала сделайте хотя бы одну ставку',

    // Step 6: Hold to reveal verdict
    verdictHoldBadge: 'Спор объявлен',
    verdictHoldTitle: 'Вердикт Александра Гуся',
    verdictHoldChallenger: 'сомневается в ставке',
    verdictHoldExact: 'заявляет точное попадание!',
    verdictHoldPrompt: 'Удерживайте кнопку, чтобы открыть правильный ответ',
    holdButtonLabel: 'Удерживайте для ответа',
    holdingLabel: 'Открываем...',

    // Step 7: Resolved
    correctAnswerLabel: 'Правильный ответ',
    penaltyGiven: '+1 штраф',
    penaltyRemoved: '−2 штрафа',
    reasonUpBidderSafe: (bid: number, ans: number, bidder: string, challenger: string) =>
      `Ставка ${bid} не превысила ответ (${ans}). ${bidder} прав — ${challenger} получает 1 штраф.`,
    reasonUpBidderOver: (bid: number, ans: number, bidder: string) =>
      `Ставка ${bid} превысила истинное значение (${ans}). ${bidder} получает 1 штраф.`,
    reasonDownBidderSafe: (bid: number, ans: number, bidder: string, challenger: string) =>
      `Ставка ${bid} оказалась не ниже ответа (${ans}). ${bidder} прав — ${challenger} получает 1 штраф.`,
    reasonDownBidderUnder: (bid: number, ans: number, bidder: string) =>
      `Ставка ${bid} оказалась ниже истинного значения (${ans}). ${bidder} получает 1 штраф.`,
    reasonExact: (ans: number, player: string) =>
      `Точное попадание (${ans})! ${player} списывает 2 штрафных очка.`,
    holdForComment: 'Удерживайте для факта от Гуся',
    gooseCommentTitle: 'Комментарий Александра Гуся',
    toScoreboard: 'К счёту игроков',

    // Step 8: Scoreboard
    scoreboardTitle: 'Таблица штрафов',
    scoreboardSubtitle: 'Лимит раунда',
    eliminatedTag: 'Выбыл',
    inGameTag: 'В игре',
    nextQuestionBtn: 'Следующий вопрос',
    finishRoundBtn: 'Итоги раунда',

    // Step 9: Round Over
    roundOverTitle: 'Раунд завершён!',
    roundWinnerLabel: 'Лидер раунда',
    cardFinished: 'Карточка завершена',
    nextRoundBtn: 'Новая карточка',
    goHomeBtn: 'На главную',

    // Settings modal
    settingsTitle: 'Настройки',
    tabGeneral: 'Основные',
    tabRules: 'Правила',
    tabHistory: 'Реестр',

    keepAwakeTitle: 'Не выключать экран',
    keepAwakeDesc: 'Удерживает экран активным во время партии',
    keepAwakeUnsupported: 'Не поддерживается этим браузером',
    soundTitle: 'Звуковые эффекты',
    soundDesc: 'Озвучка ставок, таймера и вердикта',
    hapticsTitle: 'Тактильная отдача',
    hapticsDesc: 'Вибрация при нажатиях и удержании',

    deckStatusTitle: 'Прогресс колоды',
    deckStatusDesc: 'Вопросы не повторяются, пока не сыграны все 360',
    resetDeckBtn: 'Сбросить колоду',
    resetDeckConfirm: 'Сбросить список сыгранных вопросов? Все 360 вопросов снова станут доступны.',

    pwaInstallTitle: 'Установка на устройство',
    pwaInstallBtn: 'Установить приложение',
    pwaInstalledStatus: 'Установлено на устройстве',
    pwaIosGuideTitle: 'Как установить на iPhone',
    pwaIosStep1: '1. Нажмите «Поделиться» (квадрат со стрелкой вверх) внизу Safari.',
    pwaIosStep2: '2. Прокрутите вниз и выберите «На экран „Домой“».',
    pwaIosStep3: '3. Нажмите «Добавить» — игра заработает на весь экран и без интернета.',
    pwaDesktopHint: 'Откройте меню браузера и выберите «Установить приложение» для автономной работы.',

    reinstallTitle: 'Переустановить с сохранением',
    reinstallDesc: 'Обновляет кэш и файлы только этой игры, не затрагивая сохранения и другие сайты на GitHub Pages.',
    reinstallBtn: 'Переустановить сейчас',
    reinstallConfirmTitle: 'Переустановить приложение?',
    reinstallConfirmDesc: 'Кэш этой игры будет очищен и загружен заново. Текущая партия, имена игроков и сыгранные вопросы сохранятся.',
    reinstallWorking: 'Обновление кэша...',

    // Rules
    rulesGoalTitle: 'Цель игры',
    rulesGoalText: 'Не набрать штрафных очков больше лимита карточки (обычно 4–6). Выигрывает игрок с наименьшим количеством штрафов.',
    rulesStep1Title: '1. Карточка и вопрос',
    rulesStep1Text: 'Выберите одну из 3 предложенных тем и любой из 6 числовых вопросов. Сыгранные вопросы запоминаются и не повторяются до конца всей колоды.',
    rulesStep2Title: '2. Торги по очереди',
    rulesStep2Text: 'Первый игрок называет число. Каждый следующий обязан назвать строго большее число (или меньшее в режиме «ВНИЗ»), либо бросить вызов — «Отвечает Гусь!».',
    rulesStep3Title: '3. Вердикт (удержанием)',
    rulesStep3Text: 'Удерживайте кнопку, чтобы открыть ответ. Если последняя ставка не превысила правильный ответ — штраф получает усомнившийся. Если превысила — штраф получает назвавший ставку.',
    rulesAdvTitle: 'Продвинутый режим',
    rulesAdvText: 'Позволяет переключать направление торгов на «ВНИЗ» и объявлять «Точное попадание», чтобы списать 2 штрафных очка.',

    // History tab in settings
    historySearchPlaceholder: 'Поиск по вопросу или теме...',
    historyEmpty: 'Сыгранных вопросов пока нет',
    historyHoldToPeek: 'Удерживайте, чтобы увидеть ответ',
    historyAnswerPrefix: 'Ответ:',
    offlineReadyBadge: 'Оффлайн-режим активен',
  },
  en: {
    appName: 'Alexander Goose Answers',
    appTitleTop: 'Answers by',
    appTitleMain: 'Alexander Goose',
    subtitle: 'Party trivia of bluffing, bidding, and numerical intuition',
    startGame: 'Start Game',
    continueGame: 'Continue Game',
    deleteSavedTitle: 'Delete saved game?',
    deleteSavedDesc: 'The active match progress will be deleted. Saved player names and played question history will remain intact.',
    deleteBtn: 'Delete',
    cancel: 'Cancel',
    back: 'Back',
    next: 'Next',
    close: 'Close',
    ok: 'Got it',

    // Exit modal
    exitTitle: 'Return to Home?',
    exitDesc: 'Your current match is automatically saved. You can resume from this exact step anytime.',
    exitFinishedDesc: 'This round is already finished — returning home will close this match without saving it.',
    exitConfirm: 'Go Home',

    // Step 1: Players
    stepPlayersLabel: 'Step 1 of 2',
    playersTitle: 'Who is playing?',
    playersSubtitle: '2 to 8 players · tap a name to edit',
    addPlayerPlaceholder: 'New player name...',
    addPlayerBtn: 'Add',
    maxPlayersMsg: 'Maximum 8 players',
    minPlayersMsg: 'Minimum 2 players required',
    tapColorHint: 'Color',
    editNameHint: 'Edit name',
    saveName: 'Save',

    // Step 2: Mode
    stepModeLabel: 'Step 2 of 2',
    modeTitle: 'Choose Mode',
    modeNormal: 'Classic',
    modeNormalDesc: 'Standard rules: bids only go UP. The loser of a challenge takes 1 penalty.',
    modeAdvanced: 'Advanced',
    modeAdvancedDesc: 'Allows flipping bid direction DOWN and calling Exact Match (−2 penalties).',
    launchBattle: 'Start Match',

    // Step 3: Category select
    roundStep: 'Category Draft',
    chooseCategoryTitle: 'Pick a Card',
    deckRemaining: 'Deck remaining',
    deckQuestionsOf: 'of',
    penaltyLimit: 'Penalty limit',
    questionsLeftOnCard: 'left',
    deckReshuffled: 'Full deck completed! All 360 questions reshuffled for a new cycle.',

    // Step 4: Question select
    chooseQuestionTitle: 'Pick a Question',
    questionPlayed: 'Played',
    activePenalties: 'Penalties',

    // Step 5: Bidding
    directionUp: 'UP ↗',
    directionDown: 'DOWN ↘',
    currentTurn: 'Current turn',
    noBidsYet: 'Opening bid',
    lastBidLabel: 'Current bid',
    bidPlaceholder: 'Number...',
    placeBid: 'Place Bid',
    challengeBtn: 'Goose Answers!',
    challengeSub: 'Call Bluff',
    switchToDown: 'Switch DOWN ↘',
    switchToUp: 'Switch UP ↗',
    exactMatch: 'Exact! (−2)',
    undoBid: 'Undo bid',
    bidHistoryBtn: 'Bid log',
    bidHistoryEmpty: 'No bids placed yet',
    timerPause: 'Pause',
    timerResume: 'Start',
    timerExpiredTitle: "Time's up!",
    timerExpiredDesc: 'gets 1 penalty point. Turn passes on.',
    errEnterNumber: 'Enter a number',
    errMustBeHigher: 'Bid must be strictly higher than',
    errMustBeLower: 'Bid must be strictly lower than',
    errNeedBidFirst: 'Place at least one bid first',

    // Step 6: Hold to reveal verdict
    verdictHoldBadge: 'Challenge Called',
    verdictHoldTitle: "Alexander Goose's Verdict",
    verdictHoldChallenger: 'challenges the bid of',
    verdictHoldExact: 'calls an exact match!',
    verdictHoldPrompt: 'Press and hold to reveal the true answer',
    holdButtonLabel: 'Hold to Reveal Answer',
    holdingLabel: 'Revealing...',

    // Step 7: Resolved
    correctAnswerLabel: 'Correct Answer',
    penaltyGiven: '+1 penalty',
    penaltyRemoved: '−2 penalties',
    reasonUpBidderSafe: (bid: number, ans: number, bidder: string, challenger: string) =>
      `Bid ${bid} did not exceed the answer (${ans}). ${bidder} was right — ${challenger} takes 1 penalty.`,
    reasonUpBidderOver: (bid: number, ans: number, bidder: string) =>
      `Bid ${bid} exceeded the true value (${ans}). ${bidder} takes 1 penalty.`,
    reasonDownBidderSafe: (bid: number, ans: number, bidder: string, challenger: string) =>
      `Bid ${bid} was not below the answer (${ans}). ${bidder} was right — ${challenger} takes 1 penalty.`,
    reasonDownBidderUnder: (bid: number, ans: number, bidder: string) =>
      `Bid ${bid} went below the true value (${ans}). ${bidder} takes 1 penalty.`,
    reasonExact: (ans: number, player: string) =>
      `Exact match (${ans})! ${player} removes 2 penalty points.`,
    holdForComment: 'Hold for Goose commentary',
    gooseCommentTitle: 'Alexander Goose says',
    toScoreboard: 'View Standings',

    // Step 8: Scoreboard
    scoreboardTitle: 'Penalty Standings',
    scoreboardSubtitle: 'Card limit',
    eliminatedTag: 'Out',
    inGameTag: 'Active',
    nextQuestionBtn: 'Next Question',
    finishRoundBtn: 'Round Results',

    // Step 9: Round Over
    roundOverTitle: 'Round Complete!',
    roundWinnerLabel: 'Round Leader',
    cardFinished: 'Card finished',
    nextRoundBtn: 'Next Card',
    goHomeBtn: 'Home',

    // Settings modal
    settingsTitle: 'Settings',
    tabGeneral: 'General',
    tabRules: 'Rules',
    tabHistory: 'Registry',

    keepAwakeTitle: 'Keep Screen Awake',
    keepAwakeDesc: 'Prevents the display from dimming during play',
    keepAwakeUnsupported: 'Not supported in this browser',
    soundTitle: 'Sound Effects',
    soundDesc: 'Audio cues for bids, timer, and verdict',
    hapticsTitle: 'Haptic Feedback',
    hapticsDesc: 'Tactile vibration on taps and hold-to-reveal',

    deckStatusTitle: 'Deck Progress',
    deckStatusDesc: 'Questions never repeat until all 360 are played',
    resetDeckBtn: 'Reset Deck',
    resetDeckConfirm: 'Reset played questions registry? All 360 questions will become available again.',

    pwaInstallTitle: 'Install for Offline Play',
    pwaInstallBtn: 'Install App',
    pwaInstalledStatus: 'Installed on device',
    pwaIosGuideTitle: 'Install on iPhone',
    pwaIosStep1: '1. Tap the Share button (square with arrow) at the bottom of Safari.',
    pwaIosStep2: '2. Scroll down and tap "Add to Home Screen".',
    pwaIosStep3: '3. Tap "Add" — launches full-screen and works 100% offline.',
    pwaDesktopHint: 'Open your browser menu and select "Install App" for offline access.',

    reinstallTitle: 'Reinstall & Keep Saves',
    reinstallDesc: 'Refreshes only this app cache & service worker without affecting your saves or other GitHub Pages apps.',
    reinstallBtn: 'Reinstall Now',
    reinstallConfirmTitle: 'Reinstall Application?',
    reinstallConfirmDesc: 'Only this app cache will be refreshed. Your active game, player names, and played questions stay safe.',
    reinstallWorking: 'Refreshing cache...',

    // Rules
    rulesGoalTitle: 'Objective',
    rulesGoalText: 'Avoid exceeding the card penalty limit (usually 4–6). The player with the fewest penalties wins.',
    rulesStep1Title: '1. Card & Question',
    rulesStep1Text: 'Pick 1 of 3 drawn topics and choose any of its 6 numerical questions. Played questions are tracked and never repeat until the full 360-question deck finishes.',
    rulesStep2Title: '2. Take Turns Bidding',
    rulesStep2Text: 'The first player names a number. Each next player must bid strictly higher (or lower in DOWN mode), or challenge by pressing "Goose Answers!".',
    rulesStep3Title: '3. Hold-to-Reveal Verdict',
    rulesStep3Text: 'Hold the button to uncover the true answer. If the last bid did not exceed the answer, the challenger takes a penalty; otherwise the bidder takes a penalty.',
    rulesAdvTitle: 'Advanced Mode',
    rulesAdvText: 'Unlocks flipping bid direction DOWN and calling Exact Match to remove 2 penalty points.',

    // History tab in settings
    historySearchPlaceholder: 'Search question or category...',
    historyEmpty: 'No played questions yet',
    historyHoldToPeek: 'Hold to reveal answer',
    historyAnswerPrefix: 'Answer:',
    offlineReadyBadge: 'Offline mode active',
  },
} as const;

export type TranslationDict = (typeof TRANSLATIONS)['ru'];
