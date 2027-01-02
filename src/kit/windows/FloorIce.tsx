import { FloorIce } from '../common/CarWash';

/** 언 바닥(Floor ice)의 windows 예제. 동작은 common/CarWash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FloorIce thumb={thumb} />;
}
