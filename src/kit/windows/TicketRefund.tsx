import { TicketRefund } from '../common/Event';

/** 표 취소하기(Ticket refund)의 windows 예제. 동작은 common/Event.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TicketRefund thumb={thumb} />;
}
