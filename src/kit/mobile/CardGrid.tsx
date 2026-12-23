import { CardGrid } from '../common/Basics';

/** 카드 2열 그리드(mobile). 동작은 common/Basics.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <CardGrid thumb={thumb} />;
}
