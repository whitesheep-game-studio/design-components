import { ManOver } from '../common/FishingBoat';

/** 사람이 물에 빠짐(Man over)의 windows 예제. 동작은 common/FishingBoat.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ManOver thumb={thumb} />;
}
