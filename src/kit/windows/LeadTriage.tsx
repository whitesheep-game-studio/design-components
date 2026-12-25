import { LeadTriage } from '../common/Sales';

/** 새 문의 나누기(Lead triage)의 windows 예제. 동작은 common/Sales.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LeadTriage thumb={thumb} />;
}
