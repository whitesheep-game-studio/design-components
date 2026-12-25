import { WashCourse } from '../common/Laundry';

/** 세탁 코스 고르기(Wash course)의 windows 예제. 동작은 common/Laundry.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WashCourse thumb={thumb} />;
}
