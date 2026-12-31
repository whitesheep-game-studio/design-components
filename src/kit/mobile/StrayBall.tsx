import { StrayBall } from '../common/GolfRange';

/** 밖으로 나간 공(Stray ball)의 mobile 예제. 동작은 common/GolfRange.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StrayBall thumb={thumb} />;
}
