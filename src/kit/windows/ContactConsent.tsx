import { ContactConsent } from '../common/Crm';

/** 연락 동의(Contact consent)의 windows 예제. 동작은 common/Crm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ContactConsent thumb={thumb} />;
}
