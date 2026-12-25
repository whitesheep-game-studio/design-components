import { PaymentDue } from '../common/Outsource';

/** 외주 대금 줄 날(Payment due)의 web 예제. 동작은 common/Outsource.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PaymentDue thumb={thumb} />;
}
