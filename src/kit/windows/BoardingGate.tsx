import { BoardingGate } from '../common/Airport';

/** 탑승구 가기(Boarding gate)의 windows 예제. 동작은 common/Airport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardingGate thumb={thumb} />;
}
