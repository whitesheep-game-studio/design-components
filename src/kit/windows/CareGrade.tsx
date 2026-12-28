import { CareGrade } from '../common/Elder';

/** 장기요양 신청(Care grade)의 windows 예제. 동작은 common/Elder.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CareGrade thumb={thumb} />;
}
