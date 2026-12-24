import { VolunteerFinder } from '../common/Giving';

/** 봉사 찾기(Volunteer finder)의 windows 예제. 동작은 common/Giving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VolunteerFinder thumb={thumb} />;
}
