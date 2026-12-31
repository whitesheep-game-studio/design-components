import { SickClean } from '../common/KidsCafe';

/** 토한 자리 치우기(Sick clean)의 windows 예제. 동작은 common/KidsCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SickClean thumb={thumb} />;
}
