import { ShelterFinder } from '../common/Safety';

/** 대피소 찾기(Shelter finder)의 windows 예제. 동작은 common/Safety.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShelterFinder thumb={thumb} />;
}
