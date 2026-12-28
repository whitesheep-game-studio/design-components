import { GateOpen } from '../common/Parking';

/** 차단기 열기(Gate open)의 windows 예제. 동작은 common/Parking.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GateOpen thumb={thumb} />;
}
