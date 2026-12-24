import { TicketTypes } from '../common/Event';

/** 표 종류 고르기(Ticket types)의 windows 예제. 동작은 common/Event.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TicketTypes thumb={thumb} />;
}
