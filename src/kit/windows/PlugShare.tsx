import { PlugShare } from '../common/Campground';

/** 텐트 전기 나눠 쓰기(Plug share)의 windows 예제. 동작은 common/Campground.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlugShare thumb={thumb} />;
}
