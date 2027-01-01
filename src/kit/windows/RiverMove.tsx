import { RiverMove } from '../common/Campground';

/** 물가 자리 비우기(River move)의 windows 예제. 동작은 common/Campground.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RiverMove thumb={thumb} />;
}
