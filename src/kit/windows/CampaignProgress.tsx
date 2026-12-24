import { CampaignProgress } from '../common/Giving';

/** 모금함(Campaign progress)의 windows 예제. 동작은 common/Giving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CampaignProgress thumb={thumb} />;
}
