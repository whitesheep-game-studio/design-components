import { PaneKind } from '../common/GlassShop';

/** 자를 수 있는 유리(Pane kind)의 windows 예제. 동작은 common/GlassShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PaneKind thumb={thumb} />;
}
