import { BreakEven } from '../common/Costing';

/** 몇 개부터 남나(Break-even point)의 windows 예제. 동작은 common/Costing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BreakEven thumb={thumb} />;
}
