import { CustomerMerge } from '../common/Crm';

/** 겹친 고객 합치기(Customer merge)의 windows 예제. 동작은 common/Crm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CustomerMerge thumb={thumb} />;
}
