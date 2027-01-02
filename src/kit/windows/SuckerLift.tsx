import { SuckerLift } from '../common/GlassShop';

/** 흡착기로 들기(Sucker lift)의 windows 예제. 동작은 common/GlassShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SuckerLift thumb={thumb} />;
}
