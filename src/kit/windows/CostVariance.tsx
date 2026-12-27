import { CostVariance } from '../common/Costing';

/** 계획과 다른 까닭(Cost variance)의 windows 예제. 동작은 common/Costing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CostVariance thumb={thumb} />;
}
