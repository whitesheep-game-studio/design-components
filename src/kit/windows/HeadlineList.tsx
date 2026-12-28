import { HeadlineList } from '../common/News';

/** 기사 목록(Headline list)의 windows 예제. 동작은 common/News.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HeadlineList thumb={thumb} />;
}
