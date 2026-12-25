import { CustomerHandover } from '../common/Crm';

/** 담당 넘기기(Customer handover)의 windows 예제. 동작은 common/Crm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CustomerHandover thumb={thumb} />;
}
