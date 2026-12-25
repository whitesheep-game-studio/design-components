import { StaffTransfer } from '../common/Staff';

/** 자리 옮기기(Staff transfer)의 windows 예제. 동작은 common/Staff.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StaffTransfer thumb={thumb} />;
}
