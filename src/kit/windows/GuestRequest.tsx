import { GuestRequest } from '../common/Hotel';

/** 손님 부탁(Guest request)의 windows 예제. 동작은 common/Hotel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GuestRequest thumb={thumb} />;
}
