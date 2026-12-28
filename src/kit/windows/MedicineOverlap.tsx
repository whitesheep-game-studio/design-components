import { MedicineOverlap } from '../common/Pharmacy';

/** 겹치는 약 보기(Medicine overlap)의 windows 예제. 동작은 common/Pharmacy.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MedicineOverlap thumb={thumb} />;
}
