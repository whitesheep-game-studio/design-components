import { WorkloadView } from '../common/Project';

/** 맡은 일의 양(Workload view)의 windows 예제. 동작은 common/Project.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkloadView thumb={thumb} />;
}
