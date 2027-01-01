import { GustLine } from '../common/Campground';

/** 바람에 접는 차례(Gust line)의 windows 예제. 동작은 common/Campground.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GustLine thumb={thumb} />;
}
