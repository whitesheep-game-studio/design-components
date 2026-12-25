import { HomeworkBoard } from '../common/Classroom';

/** 과제 모아 보기(Homework board)의 windows 예제. 동작은 common/Classroom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HomeworkBoard thumb={thumb} />;
}
