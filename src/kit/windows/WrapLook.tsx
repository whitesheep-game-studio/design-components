import { WrapLook } from '../common/Post';

/** 포장 살피기(Wrap look)의 windows 예제. 동작은 common/Post.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WrapLook thumb={thumb} />;
}
