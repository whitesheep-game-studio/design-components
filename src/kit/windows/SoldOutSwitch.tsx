import { SoldOutSwitch } from '../common/Store';

/** 다 팔린 것 내리기(Sold-out switch)의 windows 예제. 동작은 common/Store.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SoldOutSwitch thumb={thumb} />;
}
