import { ScrapeNote } from '../common/Parking';

/** 긁힘 알림 받기(Scrape note)의 windows 예제. 동작은 common/Parking.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ScrapeNote thumb={thumb} />;
}
