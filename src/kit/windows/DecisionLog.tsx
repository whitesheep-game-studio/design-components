import { DecisionLog } from '../common/Project';

/** 정한 일 기록(Decision log)의 windows 예제. 동작은 common/Project.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DecisionLog thumb={thumb} />;
}
