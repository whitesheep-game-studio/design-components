import { EditableGrid } from '../common/BizData';

/** WSDS 1.5.0 Editable grid 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EditableGrid thumb={thumb} />;
}
