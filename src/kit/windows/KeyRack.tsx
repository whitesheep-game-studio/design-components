import { KeyRack } from '../common/Parking';

/** 맡은 차 열쇠(Key rack)의 windows 예제. 동작은 common/Parking.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KeyRack thumb={thumb} />;
}
