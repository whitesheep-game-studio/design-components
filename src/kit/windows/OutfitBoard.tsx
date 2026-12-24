import { OutfitBoard } from '../common/Fashion';

/** 옷 맞춰 보기(Outfit board)의 windows 예제. 동작은 common/Fashion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OutfitBoard thumb={thumb} />;
}
