import { GateScan } from '../common/Event';

/** 입장 표 확인하기(Gate scan)의 windows 예제. 동작은 common/Event.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GateScan thumb={thumb} />;
}
