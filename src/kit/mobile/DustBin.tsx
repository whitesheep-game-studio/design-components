import { DustBin } from '../common/WoodShop';

/** 집진기 통(Dust bin)의 mobile 예제. 동작은 common/WoodShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DustBin thumb={thumb} />;
}
