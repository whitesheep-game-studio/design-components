import { BallCount } from '../common/GolfRange';

/** 남은 공 보기(Ball count)의 windows 예제. 동작은 common/GolfRange.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BallCount thumb={thumb} />;
}
