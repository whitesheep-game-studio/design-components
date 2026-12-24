import { VolunteerHours } from '../common/Giving';

/** 봉사한 시간(Volunteer hours)의 macos 예제. 동작은 common/Giving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VolunteerHours thumb={thumb} />;
}
