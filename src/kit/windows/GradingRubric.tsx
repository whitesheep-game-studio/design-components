import { GradingRubric } from '../common/Classroom';

/** 채점 기준표(Grading rubric)의 windows 예제. 동작은 common/Classroom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GradingRubric thumb={thumb} />;
}
