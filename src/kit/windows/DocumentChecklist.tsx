import { DocumentChecklist } from '../common/Civic';

/** 낼 서류 챙기기(Document checklist)의 windows 예제. 동작은 common/Civic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DocumentChecklist thumb={thumb} />;
}
