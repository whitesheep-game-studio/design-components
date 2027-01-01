import { FootAsk } from '../common/NailShop';

/** 발 하기 전에 묻기(Foot ask)의 windows 예제. 동작은 common/NailShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FootAsk thumb={thumb} />;
}
