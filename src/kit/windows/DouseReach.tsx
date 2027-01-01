import { DouseReach } from '../common/Campground';

/** 소화기 자리 보기(Douse reach)의 windows 예제. 동작은 common/Campground.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DouseReach thumb={thumb} />;
}
