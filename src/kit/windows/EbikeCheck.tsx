import { EbikeCheck } from '../common/Bikeshop';

/** 전기자전거 받기(E-bike check)의 windows 예제. 동작은 common/Bikeshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EbikeCheck thumb={thumb} />;
}
