import { ColorHold } from '../common/PrintShop';

/** 색 견주기(Color hold)의 windows 예제. 동작은 common/PrintShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColorHold thumb={thumb} />;
}
