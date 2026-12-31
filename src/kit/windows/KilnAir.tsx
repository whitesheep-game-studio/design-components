import { KilnAir } from '../common/Bathhouse';

/** 불가마 공기 보기(Kiln air)의 windows 예제. 동작은 common/Bathhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KilnAir thumb={thumb} />;
}
