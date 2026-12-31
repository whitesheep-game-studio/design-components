import { JumpTurn } from '../common/KidsCafe';

/** 방방 차례(Jump turn)의 windows 예제. 동작은 common/KidsCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JumpTurn thumb={thumb} />;
}
