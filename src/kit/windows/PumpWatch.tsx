import { PumpWatch } from '../common/Fuel';

/** 주유기 살피기(Pump watch)의 windows 예제. 동작은 common/Fuel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PumpWatch thumb={thumb} />;
}
