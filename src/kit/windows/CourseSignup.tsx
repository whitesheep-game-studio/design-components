import { CourseSignup } from '../common/Campus';

/** 수강 신청(Course signup)의 windows 예제. 동작은 common/Campus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CourseSignup thumb={thumb} />;
}
