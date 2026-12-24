import { PhotoTimeline } from '../common/Photo';

/** 날짜별 사진(Photo timeline)의 windows 예제. 동작은 common/Photo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PhotoTimeline thumb={thumb} />;
}
