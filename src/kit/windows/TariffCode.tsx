import { TariffCode } from '../common/Trade';

/** 품목 번호 찾기(Tariff code finder)의 windows 예제. 동작은 common/Trade.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TariffCode thumb={thumb} />;
}
