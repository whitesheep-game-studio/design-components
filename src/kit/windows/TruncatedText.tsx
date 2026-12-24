import { TruncatedText } from '../common/Assist';

/** 줄인 글(Truncated text)의 windows 예제. 동작은 common/Assist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TruncatedText thumb={thumb} />;
}
