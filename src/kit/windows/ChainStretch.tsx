import { ChainStretch } from '../common/Bikeshop';

/** 체인 늘어남 보기(Chain stretch)의 windows 예제. 동작은 common/Bikeshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChainStretch thumb={thumb} />;
}
