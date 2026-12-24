import { TicketTransfer } from '../common/Event';

/** 표 넘기기(Ticket transfer)의 windows 예제. 동작은 common/Event.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TicketTransfer thumb={thumb} />;
}
