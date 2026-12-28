import { CampaignLink } from '../common/Campaign';

/** 어디서 왔는지 아는 주소(Campaign link)의 windows 예제. 동작은 common/Campaign.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CampaignLink thumb={thumb} />;
}
