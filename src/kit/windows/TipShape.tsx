import { TipShape } from '../common/NailShop';

/** 손톱 끝 모양 고르기(Tip shape)의 windows 예제. 동작은 common/NailShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TipShape thumb={thumb} />;
}
