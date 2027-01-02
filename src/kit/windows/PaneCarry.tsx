import { PaneCarry } from '../common/GlassShop';

/** 유리 나르기(Pane carry)의 windows 예제. 동작은 common/GlassShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PaneCarry thumb={thumb} />;
}
