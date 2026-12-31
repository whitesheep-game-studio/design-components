import { KeyCopy } from '../common/Hardware';

/** 열쇠 깎기(Key copy)의 windows 예제. 동작은 common/Hardware.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KeyCopy thumb={thumb} />;
}
