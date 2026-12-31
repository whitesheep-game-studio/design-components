import { AirTurn } from '../common/StudyCafe';

/** 환기하기(Air turn)의 windows 예제. 동작은 common/StudyCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AirTurn thumb={thumb} />;
}
