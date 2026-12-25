import { FxExposure } from '../common/Trade';

/** 환율에 걸린 돈(Currency exposure)의 windows 예제. 동작은 common/Trade.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FxExposure thumb={thumb} />;
}
