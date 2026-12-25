import { KitchenTimers } from '../common/Cook';

/** 요리 타이머 여럿(Kitchen timers)의 windows 예제. 동작은 common/Cook.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KitchenTimers thumb={thumb} />;
}
