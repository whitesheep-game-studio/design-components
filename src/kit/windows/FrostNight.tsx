import { FrostNight } from '../common/Greenhouse';

/** 난방이 멈춘 밤(Frost night)의 windows 예제. 동작은 common/Greenhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FrostNight thumb={thumb} />;
}
