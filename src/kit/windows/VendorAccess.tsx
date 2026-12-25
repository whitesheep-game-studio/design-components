import { VendorAccess } from '../common/Outsource';

/** 외주 직원 권한(Vendor access)의 windows 예제. 동작은 common/Outsource.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VendorAccess thumb={thumb} />;
}
