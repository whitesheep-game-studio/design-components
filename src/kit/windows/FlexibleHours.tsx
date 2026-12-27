import { FlexibleHours } from '../common/Attend';

/** 일하는 때 정하기(Flexible hours)의 windows 예제. 동작은 common/Attend.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlexibleHours thumb={thumb} />;
}
