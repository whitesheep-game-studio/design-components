import { MeterReading } from '../common/Apt';

/** 검침 적기(Meter reading)의 windows 예제. 동작은 common/Apt.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MeterReading thumb={thumb} />;
}
