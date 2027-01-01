import { LineTangle } from '../common/FishingBoat';

/** 엉킨 줄 풀기(Line tangle)의 windows 예제. 동작은 common/FishingBoat.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LineTangle thumb={thumb} />;
}
