import { LeavingSteps } from '../common/Staff';

/** 그만둘 때 정리(Leaving steps)의 windows 예제. 동작은 common/Staff.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LeavingSteps thumb={thumb} />;
}
