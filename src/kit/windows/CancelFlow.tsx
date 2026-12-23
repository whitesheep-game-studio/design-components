import { CancelFlow } from '../common/Billing';

/** WSDS 1.9.0 Cancel flow 명세의 windows 예제. 동작은 common/Billing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CancelFlow thumb={thumb} />;
}
