import { WaterWatch } from '../common/Pool';

/** 아이 지켜볼 사람 정하기(Water watcher)의 windows 예제. 동작은 common/Pool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WaterWatch thumb={thumb} />;
}
