import { SwimClass } from '../common/Pool';

/** 수영 반 고르기(Swim class)의 windows 예제. 동작은 common/Pool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SwimClass thumb={thumb} />;
}
