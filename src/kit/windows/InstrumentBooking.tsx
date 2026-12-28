import { InstrumentBooking } from '../common/Lab';

/** 장비 쓰는 때(Instrument booking)의 windows 예제. 동작은 common/Lab.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InstrumentBooking thumb={thumb} />;
}
