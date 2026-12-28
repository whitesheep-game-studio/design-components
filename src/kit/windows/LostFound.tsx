import { LostFound } from '../common/Hotel';

/** 두고 간 물건(Lost and found)의 windows 예제. 동작은 common/Hotel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LostFound thumb={thumb} />;
}
