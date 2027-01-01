import { AshDrum } from '../common/Campground';

/** 재통 비우기(Ash drum)의 windows 예제. 동작은 common/Campground.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AshDrum thumb={thumb} />;
}
