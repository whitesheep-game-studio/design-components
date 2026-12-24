import { ElevationProfile } from '../common/Outdoor';

/** 높이 그림(Elevation profile)의 mobile 예제. 동작은 common/Outdoor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ElevationProfile thumb={thumb} />;
}
