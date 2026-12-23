import { JsonViewer } from '../common/DevTool';

/** WSDS 1.13.0 JSON viewer 명세의 windows 예제. 동작은 common/DevTool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JsonViewer thumb={thumb} />;
}
