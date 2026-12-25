import { LiveQuiz } from '../common/Classroom';

/** 함께 푸는 퀴즈(Live quiz)의 windows 예제. 동작은 common/Classroom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiveQuiz thumb={thumb} />;
}
