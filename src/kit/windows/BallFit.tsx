import { BallFit } from '../common/Bowling';

/** 공 고르기(Ball fit)의 windows 예제. 동작은 common/Bowling.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BallFit thumb={thumb} />;
}
