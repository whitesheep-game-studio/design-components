import { GoodsAsk } from '../common/Post';

/** 보낼 수 없는 것 묻기(Goods ask)의 windows 예제. 동작은 common/Post.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GoodsAsk thumb={thumb} />;
}
