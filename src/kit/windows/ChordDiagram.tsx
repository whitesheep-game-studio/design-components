import { ChordDiagram } from '../common/Music';

/** 코드 짚는 법(Chord diagram)의 windows 예제. 동작은 common/Music.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChordDiagram thumb={thumb} />;
}
