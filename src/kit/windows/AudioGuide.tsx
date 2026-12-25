import { AudioGuide } from '../common/Museum';

/** 오디오 안내(Audio guide)의 windows 예제. 동작은 common/Museum.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AudioGuide thumb={thumb} />;
}
