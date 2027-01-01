import { LedgeTie } from '../common/AirCon';

/** 난간 밖 작업(Ledge tie)의 windows 예제. 동작은 common/AirCon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LedgeTie thumb={thumb} />;
}
