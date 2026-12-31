import { WashAir } from '../common/PrintShop';

/** 세척제 쓰기(Wash air)의 windows 예제. 동작은 common/PrintShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WashAir thumb={thumb} />;
}
