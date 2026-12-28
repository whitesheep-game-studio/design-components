import { SwimReady } from '../common/Pool';

/** 물에 들어가기 전에(Swim ready)의 windows 예제. 동작은 common/Pool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SwimReady thumb={thumb} />;
}
