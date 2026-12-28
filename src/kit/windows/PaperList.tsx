import { PaperList } from '../common/Lab';

/** 논문 목록(Paper list)의 windows 예제. 동작은 common/Lab.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PaperList thumb={thumb} />;
}
