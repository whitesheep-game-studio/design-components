import { ShadeFinder } from '../common/Fashion';

/** 피부에 맞는 색 찾기(Shade finder)의 windows 예제. 동작은 common/Fashion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShadeFinder thumb={thumb} />;
}
