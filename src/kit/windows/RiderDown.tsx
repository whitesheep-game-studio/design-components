import { RiderDown } from '../common/Riding';

/** 말에서 떨어진 분(Rider down)의 windows 예제. 동작은 common/Riding.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RiderDown thumb={thumb} />;
}
