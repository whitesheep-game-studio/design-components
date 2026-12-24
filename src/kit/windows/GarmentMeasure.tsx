import { GarmentMeasure } from '../common/Fashion';

/** 내 옷과 재어 보기(Garment measure)의 windows 예제. 동작은 common/Fashion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GarmentMeasure thumb={thumb} />;
}
