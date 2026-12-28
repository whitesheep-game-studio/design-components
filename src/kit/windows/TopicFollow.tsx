import { TopicFollow } from '../common/News';

/** 관심 주제(Topic follow)의 windows 예제. 동작은 common/News.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TopicFollow thumb={thumb} />;
}
