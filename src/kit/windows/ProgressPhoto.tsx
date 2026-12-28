import { ProgressPhoto } from '../common/Site';

/** 같은 자리 사진(Progress photo)의 windows 예제. 동작은 common/Site.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ProgressPhoto thumb={thumb} />;
}
