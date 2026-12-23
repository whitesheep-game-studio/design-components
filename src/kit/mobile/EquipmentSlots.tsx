import { EquipmentSlots } from '../common/Battle';

/** WSDS 1.4.0 Equipment slots 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EquipmentSlots thumb={thumb} />;
}
