import { RichTextEditor } from '../common/Life';

/** WSDS 1.4.0 Rich text editor 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RichTextEditor thumb={thumb} />;
}
