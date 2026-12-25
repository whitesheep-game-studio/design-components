import { BillOfMaterials } from '../common/Costing';

/** 들어가는 재료(Bill of materials)의 windows 예제. 동작은 common/Costing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BillOfMaterials thumb={thumb} />;
}
