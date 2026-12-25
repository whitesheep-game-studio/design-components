import { EpisodeList } from '../common/Tv';

/** 회차 고르기(Episode list)의 windows 예제. 동작은 common/Tv.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EpisodeList thumb={thumb} />;
}
