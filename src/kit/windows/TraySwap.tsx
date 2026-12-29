import { TraySwap } from '../common/SideDish';

/** 반찬통 바꾸기(Tray swap)의 windows 예제. 동작은 common/SideDish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TraySwap thumb={thumb} />;
}
