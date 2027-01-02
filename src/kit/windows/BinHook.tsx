import { BinHook } from '../common/Refuse';

/** 큰 통 올리기(Bin hook)의 windows 예제. 동작은 common/Refuse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BinHook thumb={thumb} />;
}
