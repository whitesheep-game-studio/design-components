import { DeckNames } from '../common/FishingBoat';

/** 승선 명부 맞추기(Deck names)의 windows 예제. 동작은 common/FishingBoat.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DeckNames thumb={thumb} />;
}
