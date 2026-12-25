import { DiscountRequest } from '../common/Sales';

/** 할인 요청(Discount request)의 windows 예제. 동작은 common/Sales.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DiscountRequest thumb={thumb} />;
}
