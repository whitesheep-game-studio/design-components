import { SessionPlanner } from '../common/Event';

/** 발표 골라 담기(Session planner)의 windows 예제. 동작은 common/Event.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SessionPlanner thumb={thumb} />;
}
