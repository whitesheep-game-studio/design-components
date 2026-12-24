import { CoverLetter } from '../common/Career';

/** 자기소개서 쓰기(Cover letter)의 windows 예제. 동작은 common/Career.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CoverLetter thumb={thumb} />;
}
