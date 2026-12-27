import { PayChange } from '../common/Staff';

/** 급여 바꾸기(Pay change)의 windows 예제. 동작은 common/Staff.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PayChange thumb={thumb} />;
}
