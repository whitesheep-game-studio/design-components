import { MedicineDisposal } from '../common/Pharmacy';

/** 안 먹는 약 버리기(Medicine disposal)의 windows 예제. 동작은 common/Pharmacy.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MedicineDisposal thumb={thumb} />;
}
