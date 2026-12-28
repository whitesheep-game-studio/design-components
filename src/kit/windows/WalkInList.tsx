import { WalkInList } from '../common/Store';

/** 기다리는 손님(Walk-in list)의 windows 예제. 동작은 common/Store.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WalkInList thumb={thumb} />;
}
