import { FishSting } from '../common/FishingBoat';

/** 물고기 가시에 쏘임(Fish sting)의 windows 예제. 동작은 common/FishingBoat.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FishSting thumb={thumb} />;
}
