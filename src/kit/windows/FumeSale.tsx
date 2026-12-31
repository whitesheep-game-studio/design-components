import { FumeSale } from '../common/Hardware';

/** 본드와 시너 팔기(Fume sale)의 windows 예제. 동작은 common/Hardware.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FumeSale thumb={thumb} />;
}
