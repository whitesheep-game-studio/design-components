import { SashHang } from '../common/GlassShop';

/** 창짝 달기(Sash hang)의 windows 예제. 동작은 common/GlassShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SashHang thumb={thumb} />;
}
