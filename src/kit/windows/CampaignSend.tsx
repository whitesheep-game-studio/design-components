import { CampaignSend } from '../common/Campaign';

/** 광고 보내기 전 확인(Campaign send)의 windows 예제. 동작은 common/Campaign.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CampaignSend thumb={thumb} />;
}
