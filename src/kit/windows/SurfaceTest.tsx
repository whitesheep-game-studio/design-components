import { SurfaceTest } from '../common/Cleaning';

/** 안 보이는 곳 먼저 닦기(Surface test)의 windows 예제. 동작은 common/Cleaning.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SurfaceTest thumb={thumb} />;
}
