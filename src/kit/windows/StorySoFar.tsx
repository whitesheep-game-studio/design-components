import { StorySoFar } from '../common/News';

/** 지금까지 이야기(Story so far)의 windows 예제. 동작은 common/News.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StorySoFar thumb={thumb} />;
}
