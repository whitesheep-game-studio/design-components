import { FlatFix } from '../common/Bikeshop';

/** 펑크 고치기(Flat fix)의 windows 예제. 동작은 common/Bikeshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlatFix thumb={thumb} />;
}
