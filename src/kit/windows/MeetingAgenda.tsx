import { MeetingAgenda } from '../common/Project';

/** 회의 차례(Meeting agenda)의 windows 예제. 동작은 common/Project.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MeetingAgenda thumb={thumb} />;
}
