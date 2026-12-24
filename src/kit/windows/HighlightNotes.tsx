import { HighlightNotes } from '../common/Library';

/** 밑줄과 메모(Highlight notes)의 windows 예제. 동작은 common/Library.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HighlightNotes thumb={thumb} />;
}
