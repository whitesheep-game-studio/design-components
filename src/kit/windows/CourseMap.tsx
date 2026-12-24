import { CourseMap } from '../common/Lang';

/** 배움길(Course map)의 windows 예제. 동작은 common/Lang.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CourseMap thumb={thumb} />;
}
