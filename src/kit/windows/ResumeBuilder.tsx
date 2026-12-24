import { ResumeBuilder } from '../common/Career';

/** 이력서 쓰기(Resume builder)의 windows 예제. 동작은 common/Career.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ResumeBuilder thumb={thumb} />;
}
