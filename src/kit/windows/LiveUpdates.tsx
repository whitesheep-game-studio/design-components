import { LiveUpdates } from '../common/News';

/** 이어지는 소식(Live updates)의 windows 예제. 동작은 common/News.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiveUpdates thumb={thumb} />;
}
