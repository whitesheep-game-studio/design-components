import { WorkAway } from '../common/Attend';

/** 밖에서 일하기(Work away)의 windows 예제. 동작은 common/Attend.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkAway thumb={thumb} />;
}
