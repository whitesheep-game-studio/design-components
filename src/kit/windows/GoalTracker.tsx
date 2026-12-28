import { GoalTracker } from '../common/Project';

/** 목표와 결과(Goal tracker)의 windows 예제. 동작은 common/Project.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GoalTracker thumb={thumb} />;
}
