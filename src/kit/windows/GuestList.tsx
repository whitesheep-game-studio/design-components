import { GuestList } from '../common/Occasion';

/** 손님 명단(Guest list)의 windows 예제. 동작은 common/Occasion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GuestList thumb={thumb} />;
}
