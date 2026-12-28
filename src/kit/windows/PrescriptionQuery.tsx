import { PrescriptionQuery } from '../common/Pharmacy';

/** 처방 물어보기(Prescription query)의 windows 예제. 동작은 common/Pharmacy.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PrescriptionQuery thumb={thumb} />;
}
