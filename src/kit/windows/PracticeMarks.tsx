import { PracticeMarks } from '../common/DriveSchool';

/** 연습 채점 보기(Practice marks)의 windows 예제. 동작은 common/DriveSchool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PracticeMarks thumb={thumb} />;
}
