import { CorrectionNotice } from '../common/News';

/** 바로잡습니다(Correction notice)의 windows 예제. 동작은 common/News.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CorrectionNotice thumb={thumb} />;
}
