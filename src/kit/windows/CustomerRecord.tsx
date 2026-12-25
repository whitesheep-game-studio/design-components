import { CustomerRecord } from '../common/Crm';

/** 고객 한눈에 보기(Customer record)의 windows 예제. 동작은 common/Crm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CustomerRecord thumb={thumb} />;
}
