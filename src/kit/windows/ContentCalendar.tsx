import { ContentCalendar } from '../common/Campaign';

/** 글 올릴 날(Content calendar)의 windows 예제. 동작은 common/Campaign.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ContentCalendar thumb={thumb} />;
}
