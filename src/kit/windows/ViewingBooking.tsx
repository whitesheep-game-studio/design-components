import { ViewingBooking } from '../common/Estate';

/** WSDS 1.12.0 Viewing booking 명세의 windows 예제. 동작은 common/Estate.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ViewingBooking thumb={thumb} />;
}
