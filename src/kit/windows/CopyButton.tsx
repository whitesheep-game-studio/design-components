import { CopyButton } from '../common/Assist';

/** 복사 버튼(Copy button)의 windows 예제. 동작은 common/Assist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CopyButton thumb={thumb} />;
}
