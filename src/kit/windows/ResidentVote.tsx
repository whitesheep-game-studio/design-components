import { ResidentVote } from '../common/Apt';

/** 주민 투표(Resident vote)의 windows 예제. 동작은 common/Apt.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ResidentVote thumb={thumb} />;
}
