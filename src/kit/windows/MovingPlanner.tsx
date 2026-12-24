import { MovingPlanner } from '../common/Moving';

/** 이사 준비(Moving planner)의 windows 예제. 동작은 common/Moving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MovingPlanner thumb={thumb} />;
}
