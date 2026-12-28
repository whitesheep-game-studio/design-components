import { DormPass } from '../common/Campus';

/** 기숙사 외박(Dorm pass)의 windows 예제. 동작은 common/Campus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DormPass thumb={thumb} />;
}
