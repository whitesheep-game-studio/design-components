import { JobPost } from '../common/Career';

/** 채용 공고(Job post)의 windows 예제. 동작은 common/Career.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JobPost thumb={thumb} />;
}
