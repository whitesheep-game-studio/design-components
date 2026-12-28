import { ShowStop } from '../common/Theater';

/** 상영이 멈췄을 때(Show stop)의 windows 예제. 동작은 common/Theater.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShowStop thumb={thumb} />;
}
