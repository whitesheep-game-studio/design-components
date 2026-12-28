import { KennelBoard } from '../common/Vet';

/** 입원장 보기(Kennel board)의 windows 예제. 동작은 common/Vet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KennelBoard thumb={thumb} />;
}
