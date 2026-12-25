import { ProgramGuide } from '../common/Tv';

/** 편성표(Program guide)의 windows 예제. 동작은 common/Tv.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ProgramGuide thumb={thumb} />;
}
