import { CouponMaker } from '../common/Campaign';

/** 쿠폰 만들기(Coupon maker)의 windows 예제. 동작은 common/Campaign.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CouponMaker thumb={thumb} />;
}
