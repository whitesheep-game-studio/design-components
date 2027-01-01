import { SwapPlate } from '../common/Schoolmeal';

/** 대체식 식판 주기(Swap plate)의 windows 예제. 동작은 common/Schoolmeal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SwapPlate thumb={thumb} />;
}
