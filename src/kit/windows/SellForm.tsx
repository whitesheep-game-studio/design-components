import { SellForm } from '../common/Resale';

/** 팔 물건 올리기(Sell form)의 windows 예제. 동작은 common/Resale.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SellForm thumb={thumb} />;
}
