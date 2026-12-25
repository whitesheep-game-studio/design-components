import { NoiseNote } from '../common/Apt';

/** 층간소음 알리기(Noise note)의 windows 예제. 동작은 common/Apt.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NoiseNote thumb={thumb} />;
}
