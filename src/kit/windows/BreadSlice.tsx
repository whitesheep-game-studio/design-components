import { BreadSlice } from '../common/Bakery';

/** 빵 썰어 받기(Bread slicer)의 windows 예제. 동작은 common/Bakery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BreadSlice thumb={thumb} />;
}
