import { CrownTrack } from '../common/Dental';

/** 보철물 도착 확인(Crown track)의 windows 예제. 동작은 common/Dental.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CrownTrack thumb={thumb} />;
}
