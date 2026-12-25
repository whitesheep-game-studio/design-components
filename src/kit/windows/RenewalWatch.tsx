import { RenewalWatch } from '../common/Crm';

/** 재계약 살피기(Renewal watch)의 windows 예제. 동작은 common/Crm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RenewalWatch thumb={thumb} />;
}
