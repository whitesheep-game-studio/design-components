import { FirstClimb } from '../common/ClimbGym';

/** 처음 온 분 안내(First climb)의 windows 예제. 동작은 common/ClimbGym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FirstClimb thumb={thumb} />;
}
