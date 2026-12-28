import { DoseLabel } from '../common/Pharmacy';

/** 약봉지 만들기(Dose label)의 windows 예제. 동작은 common/Pharmacy.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DoseLabel thumb={thumb} />;
}
