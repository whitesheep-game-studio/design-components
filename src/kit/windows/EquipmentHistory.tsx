import { EquipmentHistory } from '../common/Facility';

/** 설비 이력(Equipment history)의 windows 예제. 동작은 common/Facility.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EquipmentHistory thumb={thumb} />;
}
