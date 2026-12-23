import { BillingHistory } from '../common/Billing';

/** WSDS 1.9.0 Billing history 명세의 windows 예제. 동작은 common/Billing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BillingHistory thumb={thumb} />;
}
