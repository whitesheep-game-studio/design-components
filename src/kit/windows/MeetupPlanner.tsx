import { MeetupPlanner } from '../common/Resale';

/** 만날 약속 잡기(Meetup planner)의 windows 예제. 동작은 common/Resale.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MeetupPlanner thumb={thumb} />;
}
