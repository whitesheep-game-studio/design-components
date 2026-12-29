import { WaterFeel } from '../common/RiceCake';

/** 물 주기(Water feel)의 windows 예제. 동작은 common/RiceCake.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WaterFeel thumb={thumb} />;
}
