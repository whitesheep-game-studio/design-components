import { ScamCheck } from '../common/Resale';

/** 사기인지 살피기(Scam check)의 windows 예제. 동작은 common/Resale.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ScamCheck thumb={thumb} />;
}
