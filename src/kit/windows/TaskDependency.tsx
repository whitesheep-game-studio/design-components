import { TaskDependency } from '../common/Project';

/** 기다리는 일(Task dependency)의 windows 예제. 동작은 common/Project.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TaskDependency thumb={thumb} />;
}
