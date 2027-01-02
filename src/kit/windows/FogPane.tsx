import { FogPane } from '../common/GlassShop';

/** 유리 사이 김(Fog pane)의 windows 예제. 동작은 common/GlassShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FogPane thumb={thumb} />;
}
