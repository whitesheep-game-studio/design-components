import { TableOfContents } from '../common/Toc';

/** WSDS 0.3.4 Table of contents의 mobile 예제. 모든 플랫폼이 common/Toc.tsx 하나를 쓴다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TableOfContents wide={false} thumb={thumb} />;
}
