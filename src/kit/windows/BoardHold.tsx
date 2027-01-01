import { BoardHold } from '../common/Taekwondo';

/** 송판 잡아 주기(Board hold)의 windows 예제. 동작은 common/Taekwondo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoardHold thumb={thumb} />;
}
