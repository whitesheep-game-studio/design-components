import { SyllabusView } from '../common/Campus';

/** 강의 계획서(Syllabus)의 windows 예제. 동작은 common/Campus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SyllabusView thumb={thumb} />;
}
