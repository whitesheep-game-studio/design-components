import { ShotList } from '../common/Portrait';

/** 꼭 찍을 사진(Shot list)의 windows 예제. 동작은 common/Portrait.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShotList thumb={thumb} />;
}
