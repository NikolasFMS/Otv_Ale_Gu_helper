import type { QuizCard } from '../data/cards';

export type Language = 'ru' | 'en';

export type GameMode = 'normal' | 'advanced';

export type BidDirection = 'up' | 'down';

export type ScreenId =
  | 'home'
  | 'setup-players'
  | 'setup-mode'
  | 'category-select'
  | 'question-select'
  | 'bidding'
  | 'verdict-hold'
  | 'resolved'
  | 'scoreboard'
  | 'round-over';

export interface PlayerProfile {
  id: string;
  name: string;
  color: string;
}

export interface Player extends PlayerProfile {
  penalties: number;
}

export interface BidEntry {
  playerId: string;
  playerName: string;
  playerColor: string;
  value: number;
}

export interface ChallengeOutcome {
  cardId?: number;
  questionIndex?: number;
  actualAnswer: number;
  actualAnswerRaw: string;
  lastBidValue: number;
  bidderName: string;
  challengerName: string;
  loserId: string | null;
  loserName: string | null;
  type: 'challenge-bidder-lost' | 'challenge-challenger-lost' | 'exact-match';
  bidDirection: BidDirection;
  comment: string;
  questionText: string;
  category: string;
}

export interface HistoryItem {
  id: string;
  cardId: number;
  category: string;
  questionIndex: number;
  text: string;
  answer: string;
  comment: string;
  timestamp: number;
}

export interface AppSettings {
  lang: Language;
  sound: boolean;
  haptics: boolean;
  keepAwake: boolean;
}

export interface GameSession {
  screen: Exclude<ScreenId, 'home'>;
  gameMode: GameMode;
  players: Player[];
  selectedCard: QuizCard | null;
  playedCardIds: number[];
  categoriesDraft: QuizCard[];
  currentQuestionIndex: number;
  questionsPlayedOnCard: boolean[];
  bids: BidEntry[];
  activeBidderIndex: number;
  bidDirection: BidDirection;
  challengeOutcome: ChallengeOutcome | null;
  timerRemaining: number;
  updatedAt: number;
}

export const PLAYER_COLORS = [
  '#E11D48', // Crimson Rose
  '#0284C7', // Ocean Blue
  '#059669', // Emerald
  '#D97706', // Amber
  '#7C3AED', // Violet
  '#0D9488', // Teal
  '#EA580C', // Tangelo
  '#4F46E5', // Indigo
];
