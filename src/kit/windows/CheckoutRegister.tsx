import { CheckoutRegister } from '../common/Store';

/** 계산대(Checkout register)의 windows 예제. 동작은 common/Store.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CheckoutRegister thumb={thumb} />;
}
