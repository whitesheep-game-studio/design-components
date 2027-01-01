import { TentGap } from '../common/Campground';

/** 텐트 자리 보기(Tent gap)의 windows 예제. 동작은 common/Campground.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TentGap thumb={thumb} />;
}
