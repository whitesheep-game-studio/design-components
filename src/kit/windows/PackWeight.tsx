import { PackWeight } from '../common/Outdoor';

/** 배낭 무게(Pack weight)의 windows 예제. 동작은 common/Outdoor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PackWeight thumb={thumb} />;
}
