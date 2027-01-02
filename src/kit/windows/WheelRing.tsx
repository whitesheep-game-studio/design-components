import { WheelRing } from '../common/WeldShop';

/** 그라인더 날(Wheel ring)의 windows 예제. 동작은 common/WeldShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WheelRing thumb={thumb} />;
}
