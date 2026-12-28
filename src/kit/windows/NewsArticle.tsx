import { NewsArticle } from '../common/News';

/** 기사 읽기(News article)의 windows 예제. 동작은 common/News.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NewsArticle thumb={thumb} />;
}
