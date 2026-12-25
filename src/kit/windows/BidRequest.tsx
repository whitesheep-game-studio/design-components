import { BidRequest } from '../common/Purchase';

/** 견적 부탁하기(Bid request)의 windows 예제. 동작은 common/Purchase.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BidRequest thumb={thumb} />;
}
