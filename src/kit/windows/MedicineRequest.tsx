import { MedicineRequest } from '../common/Daycare';

/** 약 부탁하기(Medicine request)의 windows 예제. 동작은 common/Daycare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MedicineRequest thumb={thumb} />;
}
