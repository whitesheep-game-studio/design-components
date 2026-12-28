import { MedicineCounsel } from '../common/Pharmacy';

/** 복약 설명(Medicine counsel)의 windows 예제. 동작은 common/Pharmacy.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MedicineCounsel thumb={thumb} />;
}
