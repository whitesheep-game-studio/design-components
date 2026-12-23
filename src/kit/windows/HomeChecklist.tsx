import { HomeChecklist } from '../common/Estate';

/** WSDS 1.12.0 Home checklist 명세의 windows 예제. 동작은 common/Estate.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HomeChecklist thumb={thumb} />;
}
