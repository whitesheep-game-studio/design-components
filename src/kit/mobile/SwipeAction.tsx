import { SwipeAction } from '../common/Basics';

/** 스와이프 액션(mobile). 동작은 common/Basics.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <SwipeAction thumb={thumb} />;
}
