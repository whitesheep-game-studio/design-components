import { SailCheck } from '../common/FishingBoat';

/** 나가기 전 바다 보기(Sail check)의 windows 예제. 동작은 common/FishingBoat.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SailCheck thumb={thumb} />;
}
