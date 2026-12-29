import { FavorBox } from '../common/RiceCake';

/** 답례떡 담기(Favor box)의 windows 예제. 동작은 common/RiceCake.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FavorBox thumb={thumb} />;
}
