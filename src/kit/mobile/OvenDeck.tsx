import { OvenDeck } from '../common/Bakery';

/** 오븐 단 보기(Oven decks)의 mobile 예제. 동작은 common/Bakery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OvenDeck thumb={thumb} />;
}
