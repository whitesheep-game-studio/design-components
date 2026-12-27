import { CostScenario } from '../common/Costing';

/** 값이 오르면(Cost scenario)의 windows 예제. 동작은 common/Costing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CostScenario thumb={thumb} />;
}
