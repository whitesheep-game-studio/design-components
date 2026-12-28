import { PlateFix } from '../common/Parking';

/** 번호판 바로잡기(Plate fix)의 windows 예제. 동작은 common/Parking.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlateFix thumb={thumb} />;
}
