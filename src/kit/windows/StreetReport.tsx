import { StreetReport } from '../common/Civic';

/** 동네 불편 알리기(Street report)의 windows 예제. 동작은 common/Civic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StreetReport thumb={thumb} />;
}
