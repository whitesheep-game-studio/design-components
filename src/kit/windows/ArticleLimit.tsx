import { ArticleLimit } from '../common/News';

/** 더 읽으려면(Article limit)의 windows 예제. 동작은 common/News.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ArticleLimit thumb={thumb} />;
}
