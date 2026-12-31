import { FlawLook } from '../common/Mending';

/** 맡길 때 함께 보기(Flaw look)의 windows 예제. 동작은 common/Mending.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlawLook thumb={thumb} />;
}
