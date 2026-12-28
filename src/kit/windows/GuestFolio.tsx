import { GuestFolio } from '../common/Hotel';

/** 머문 값 계산서(Guest folio)의 windows 예제. 동작은 common/Hotel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GuestFolio thumb={thumb} />;
}
