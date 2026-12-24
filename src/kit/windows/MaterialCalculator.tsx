import { MaterialCalculator } from '../common/Moving';

/** 페인트·벽지 셈(Material calculator)의 windows 예제. 동작은 common/Moving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MaterialCalculator thumb={thumb} />;
}
