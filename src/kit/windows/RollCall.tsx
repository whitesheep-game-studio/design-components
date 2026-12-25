import { RollCall } from '../common/Classroom';

/** 출석 부르기(Roll call)의 windows 예제. 동작은 common/Classroom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RollCall thumb={thumb} />;
}
