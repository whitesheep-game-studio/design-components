import { SectionLoop } from '../common/Music';

/** 어려운 곳 되풀이(Section loop)의 windows 예제. 동작은 common/Music.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SectionLoop thumb={thumb} />;
}
