import { ClubCheck } from '../common/GolfRange';

/** 빌려줄 채 보기(Club check)의 windows 예제. 동작은 common/GolfRange.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ClubCheck thumb={thumb} />;
}
