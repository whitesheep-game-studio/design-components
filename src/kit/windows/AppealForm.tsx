import { AppealForm } from '../common/Community';

/** WSDS 1.12.0 Appeal form 명세의 windows 예제. 동작은 common/Community.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AppealForm thumb={thumb} />;
}
