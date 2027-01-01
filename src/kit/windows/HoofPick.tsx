import { HoofPick } from '../common/Riding';

/** 발굽 파기(Hoof pick)의 windows 예제. 동작은 common/Riding.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HoofPick thumb={thumb} />;
}
