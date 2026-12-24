import { TablePlan } from '../common/Occasion';

/** 자리 짜기(Table plan)의 windows 예제. 동작은 common/Occasion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TablePlan thumb={thumb} />;
}
