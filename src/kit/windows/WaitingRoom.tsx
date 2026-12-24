import { WaitingRoom } from '../common/Event';

/** 예매 대기 줄(Waiting room)의 windows 예제. 동작은 common/Event.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WaitingRoom thumb={thumb} />;
}
