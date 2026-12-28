import { MeetingNotes } from '../common/Project';

/** 회의록(Meeting notes)의 windows 예제. 동작은 common/Project.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MeetingNotes thumb={thumb} />;
}
