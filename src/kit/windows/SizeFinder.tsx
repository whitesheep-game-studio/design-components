import { SizeFinder } from '../common/Fashion';

/** 내 치수 찾기(Size finder)의 windows 예제. 동작은 common/Fashion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SizeFinder thumb={thumb} />;
}
