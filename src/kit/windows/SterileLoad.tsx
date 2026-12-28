import { SterileLoad } from '../common/Dental';

/** 기구 소독 확인(Sterile load)의 windows 예제. 동작은 common/Dental.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SterileLoad thumb={thumb} />;
}
