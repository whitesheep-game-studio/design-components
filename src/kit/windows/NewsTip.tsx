import { NewsTip } from '../common/News';

/** 제보하기(News tip)의 windows 예제. 동작은 common/News.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NewsTip thumb={thumb} />;
}
