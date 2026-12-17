import { DEFAULT_CARDS, type QuizCard, type QuizQuestion } from './cards';
import { CARDS_EN_PART_1, type LocalizedCardEn } from './cardsEnPart1';
import { CARDS_EN_PART_2 } from './cardsEnPart2';
import type { Language } from '../types/game';

export const CARDS_EN: Record<number, LocalizedCardEn> = {
  ...CARDS_EN_PART_1,
  ...CARDS_EN_PART_2,
};

export function getLocalizedCategory(
  cardId: number | undefined,
  fallbackRu: string,
  lang: Language
): string {
  if (lang === 'ru') return fallbackRu;
  if (cardId !== undefined && CARDS_EN[cardId]) {
    return CARDS_EN[cardId].category;
  }
  const found = DEFAULT_CARDS.find((c) => c.category === fallbackRu);
  if (found && CARDS_EN[found.id]) {
    return CARDS_EN[found.id].category;
  }
  return fallbackRu;
}

export function getLocalizedQuestion(
  cardId: number | undefined,
  questionIndex: number,
  fallback: QuizQuestion,
  lang: Language
): QuizQuestion {
  if (lang === 'ru' || cardId === undefined) return fallback;
  const enCard = CARDS_EN[cardId];
  const enQ = enCard?.questions[questionIndex];
  if (!enQ) return fallback;
  return {
    text: enQ.text,
    answer: fallback.answer,
    comment: enQ.comment,
  };
}

export function getLocalizedCard(card: QuizCard, lang: Language): QuizCard {
  if (lang === 'ru') return card;
  const enCard = CARDS_EN[card.id];
  if (!enCard) return card;
  return {
    ...card,
    category: enCard.category,
    questions: card.questions.map((q, idx) => ({
      text: enCard.questions[idx]?.text ?? q.text,
      answer: q.answer,
      comment: enCard.questions[idx]?.comment ?? q.comment,
    })),
  };
}
