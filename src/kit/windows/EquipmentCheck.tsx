import { EquipmentCheck } from '../common/Factory';

/** 시작 전 점검(Equipment check)의 windows 예제. 동작은 common/Factory.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EquipmentCheck thumb={thumb} />;
}
