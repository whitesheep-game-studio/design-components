import { PumpStop } from '../common/AirCon';

/** 냉매 거두고 떼기(Pump stop)의 windows 예제. 동작은 common/AirCon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PumpStop thumb={thumb} />;
}
