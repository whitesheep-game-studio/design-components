import { AgentVisit } from '../common/Bank';

/** 대신 온 손님 맞기(Agent visit)의 windows 예제. 동작은 common/Bank.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AgentVisit thumb={thumb} />;
}
