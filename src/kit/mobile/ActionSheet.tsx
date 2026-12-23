import { ActionSheet } from '../common/Basics';

/** 액션 시트(mobile). 동작은 common/Basics.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <ActionSheet thumb={thumb} />;
}
