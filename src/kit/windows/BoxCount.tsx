import { BoxCount } from '../common/PrintShop';

/** 수 세어 내주기(Box count)의 windows 예제. 동작은 common/PrintShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoxCount thumb={thumb} />;
}
