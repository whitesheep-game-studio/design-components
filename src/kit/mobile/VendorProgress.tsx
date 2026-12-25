import { VendorProgress } from '../common/Outsource';

/** 외주 진행(Vendor progress)의 mobile 예제. 동작은 common/Outsource.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VendorProgress thumb={thumb} />;
}
