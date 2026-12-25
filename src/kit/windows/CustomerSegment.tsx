import { CustomerSegment } from '../common/Crm';

/** 고객 묶음 만들기(Customer segment)의 windows 예제. 동작은 common/Crm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CustomerSegment thumb={thumb} />;
}
