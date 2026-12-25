import { ParcelRoom } from '../common/Apt';

/** 맡긴 택배(Parcel room)의 windows 예제. 동작은 common/Apt.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ParcelRoom thumb={thumb} />;
}
