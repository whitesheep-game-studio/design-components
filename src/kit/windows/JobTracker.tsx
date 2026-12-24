import { JobTracker } from '../common/Career';

/** 지원한 곳 모아 보기(Job tracker)의 windows 예제. 동작은 common/Career.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JobTracker thumb={thumb} />;
}
