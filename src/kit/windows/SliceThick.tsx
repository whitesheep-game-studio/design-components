import { SliceThick } from '../common/Butcher';

/** 두께 고르기(Slice thickness)의 windows 예제. 동작은 common/Butcher.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SliceThick thumb={thumb} />;
}
