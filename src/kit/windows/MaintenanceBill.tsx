import { MaintenanceBill } from '../common/Apt';

/** 관리비 보기(Maintenance bill)의 windows 예제. 동작은 common/Apt.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MaintenanceBill thumb={thumb} />;
}
