import { HandQueue } from '../common/Classroom';

/** 손들기 차례(Hand queue)의 windows 예제. 동작은 common/Classroom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HandQueue thumb={thumb} />;
}
