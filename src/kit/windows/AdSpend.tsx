import { AdSpend } from '../common/Campaign';

/** 광고비 지켜보기(Ad spend)의 windows 예제. 동작은 common/Campaign.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AdSpend thumb={thumb} />;
}
