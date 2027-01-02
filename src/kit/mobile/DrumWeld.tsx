import { DrumWeld } from '../common/WeldShop';

/** 빈 통 자르기(Drum weld)의 mobile 예제. 동작은 common/WeldShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DrumWeld thumb={thumb} />;
}
