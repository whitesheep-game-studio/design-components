import { GaugeCheck } from '../common/Craft';

/** 게이지 맞추기(Gauge check)의 windows 예제. 동작은 common/Craft.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GaugeCheck thumb={thumb} />;
}
