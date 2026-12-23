import { ImageGenerator } from '../common/Ai';

/** WSDS 1.6.0 Image generator 명세의 windows 예제. 동작은 common/Ai.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ImageGenerator thumb={thumb} />;
}
