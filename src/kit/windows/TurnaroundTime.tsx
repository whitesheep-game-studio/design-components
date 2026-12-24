import { TurnaroundTime } from '../common/Outdoor';

/** 돌아설 때(Turnaround time)의 windows 예제. 동작은 common/Outdoor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TurnaroundTime thumb={thumb} />;
}
