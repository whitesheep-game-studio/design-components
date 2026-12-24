import { RsvpForm } from '../common/Event';

/** 초대에 답하기(RSVP form)의 windows 예제. 동작은 common/Event.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RsvpForm thumb={thumb} />;
}
