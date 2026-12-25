import { ContactLog } from '../common/Crm';

/** 연락 기록(Contact log)의 windows 예제. 동작은 common/Crm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ContactLog thumb={thumb} />;
}
