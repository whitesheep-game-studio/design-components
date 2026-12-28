import { DegreeCheck } from '../common/Campus';

/** 졸업 요건 살피기(Degree check)의 windows 예제. 동작은 common/Campus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DegreeCheck thumb={thumb} />;
}
