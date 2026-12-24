import { CandidateReview } from '../common/Career';

/** 지원자 평가(Candidate review)의 windows 예제. 동작은 common/Career.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CandidateReview thumb={thumb} />;
}
