import { SwingFilm } from '../common/GolfRange';

/** 찍거나 잡기 전에 묻기(Swing film)의 windows 예제. 동작은 common/GolfRange.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SwingFilm thumb={thumb} />;
}
