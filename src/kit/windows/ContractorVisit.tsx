import { ContractorVisit } from '../common/Facility';

/** 공사 업체 들이기(Contractor visit)의 windows 예제. 동작은 common/Facility.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ContractorVisit thumb={thumb} />;
}
