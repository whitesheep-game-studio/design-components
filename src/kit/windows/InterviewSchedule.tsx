import { InterviewSchedule } from '../common/Career';

/** 면접 때 맞추기(Interview schedule)의 windows 예제. 동작은 common/Career.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InterviewSchedule thumb={thumb} />;
}
