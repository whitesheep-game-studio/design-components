import { SaddleSet } from '../common/Bikeshop';

/** 안장 높이 맞추기(Saddle set)의 windows 예제. 동작은 common/Bikeshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SaddleSet thumb={thumb} />;
}
