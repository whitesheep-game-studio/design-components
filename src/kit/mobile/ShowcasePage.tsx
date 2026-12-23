import { ShowcasePage } from '../common/Fluid';

/** WSDS 1.7.0 초점 구성 패턴의 mobile 예제. 동작은 common/Fluid.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShowcasePage thumb={thumb} />;
}
