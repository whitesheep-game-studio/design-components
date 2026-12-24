import { SitterNote } from '../common/Pet';

/** 맡길 때 남기는 글(Sitter note)의 windows 예제. 동작은 common/Pet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SitterNote thumb={thumb} />;
}
