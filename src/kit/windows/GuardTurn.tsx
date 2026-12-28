import { GuardTurn } from '../common/Pool';

/** 지키는 자리 바꾸기(Guard rotation)의 windows 예제. 동작은 common/Pool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GuardTurn thumb={thumb} />;
}
