import { FlickCarousel } from '../common/Fluid';

/** WSDS 1.7.0 유동 동작 패턴의 mobile 예제. 동작은 common/Fluid.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlickCarousel thumb={thumb} />;
}
