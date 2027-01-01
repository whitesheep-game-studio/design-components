import { CrateBottom } from '../common/Greengrocer';

/** 상자 밑까지 보기(Crate bottom)의 windows 예제. 동작은 common/Greengrocer.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CrateBottom thumb={thumb} />;
}
