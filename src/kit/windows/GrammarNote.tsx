import { GrammarNote } from '../common/Lang';

/** 문법 한 가지(Grammar note)의 windows 예제. 동작은 common/Lang.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GrammarNote thumb={thumb} />;
}
