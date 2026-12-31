import { BallWash } from '../common/KidsCafe';

/** 볼풀 공 씻기(Ball wash)의 windows 예제. 동작은 common/KidsCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BallWash thumb={thumb} />;
}
