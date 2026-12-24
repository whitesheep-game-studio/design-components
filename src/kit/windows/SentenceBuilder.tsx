import { SentenceBuilder } from '../common/Lang';

/** 문장 만들기(Sentence builder)의 windows 예제. 동작은 common/Lang.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SentenceBuilder thumb={thumb} />;
}
