import { RepairEstimate } from '../common/Garage';

/** 정비 견적서(Repair estimate)의 windows 예제. 동작은 common/Garage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RepairEstimate thumb={thumb} />;
}
