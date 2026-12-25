import { TyphoonTrack } from '../common/Weather';

/** 태풍 길(Typhoon track)의 windows 예제. 동작은 common/Weather.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TyphoonTrack thumb={thumb} />;
}
