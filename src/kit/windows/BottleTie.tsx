import { BottleTie } from '../common/WeldShop';

/** 가스통 세우기(Bottle tie)의 windows 예제. 동작은 common/WeldShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BottleTie thumb={thumb} />;
}
