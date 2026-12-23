import { RoomBooking } from '../common/BizData';

/** WSDS 1.5.0 Resource booking 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoomBooking thumb={thumb} />;
}
