import { FloorOrder } from '../common/Cleaning';

/** 바닥 닦는 차례(Floor order)의 windows 예제. 동작은 common/Cleaning.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FloorOrder thumb={thumb} />;
}
