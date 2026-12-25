import { RequiredTraining } from '../common/Staff';

/** 꼭 들을 교육(Required training)의 windows 예제. 동작은 common/Staff.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RequiredTraining thumb={thumb} />;
}
