import { GradeBook } from '../common/Classroom';

/** 성적부(Grade book)의 windows 예제. 동작은 common/Classroom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GradeBook thumb={thumb} />;
}
