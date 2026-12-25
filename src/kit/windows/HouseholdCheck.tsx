import { HouseholdCheck } from '../common/Apt';

/** 집 방문 점검(Household check)의 windows 예제. 동작은 common/Apt.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HouseholdCheck thumb={thumb} />;
}
