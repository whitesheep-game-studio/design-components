import { TitleDetail } from '../common/Tv';

/** 작품 보기(Title detail)의 windows 예제. 동작은 common/Tv.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TitleDetail thumb={thumb} />;
}
