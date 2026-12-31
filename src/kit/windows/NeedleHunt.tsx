import { NeedleHunt } from '../common/Mending';

/** 부러진 바늘 찾기(Needle hunt)의 windows 예제. 동작은 common/Mending.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NeedleHunt thumb={thumb} />;
}
