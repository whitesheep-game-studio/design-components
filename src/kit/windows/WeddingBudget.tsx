import { WeddingBudget } from '../common/Occasion';

/** 결혼 예산(Wedding budget)의 windows 예제. 동작은 common/Occasion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeddingBudget thumb={thumb} />;
}
