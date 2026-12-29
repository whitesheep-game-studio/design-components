import { SteamerLayers } from '../common/RiceCake';

/** 시루 안치기(Steamer layers)의 windows 예제. 동작은 common/RiceCake.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SteamerLayers thumb={thumb} />;
}
