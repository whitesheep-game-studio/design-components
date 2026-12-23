import { AnswerSheet } from '../common/Exam';

/** WSDS 1.10.0 Answer sheet 명세의 windows 예제. 동작은 common/Exam.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AnswerSheet thumb={thumb} />;
}
