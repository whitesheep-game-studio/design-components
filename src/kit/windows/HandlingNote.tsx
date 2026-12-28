import { HandlingNote } from '../common/Vet';

/** 조심해서 다루기(Handling note)의 windows 예제. 동작은 common/Vet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HandlingNote thumb={thumb} />;
}
