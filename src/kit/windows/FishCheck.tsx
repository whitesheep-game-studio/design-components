import { FishCheck } from '../common/Fish';

/** 생선 살피기(Fish check)의 windows 예제. 동작은 common/Fish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FishCheck thumb={thumb} />;
}
