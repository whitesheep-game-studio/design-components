import { ServeClock } from '../common/Schoolmeal';

/** 배식 시간 보기(Serve clock)의 windows 예제. 동작은 common/Schoolmeal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ServeClock thumb={thumb} />;
}
