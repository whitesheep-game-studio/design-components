import { ViewerProfiles } from '../common/Tv';

/** 보는 사람 고르기(Viewer profiles)의 windows 예제. 동작은 common/Tv.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ViewerProfiles thumb={thumb} />;
}
