import { FallAlert } from '../common/Elder';

/** 넘어짐 알림(Fall alert)의 windows 예제. 동작은 common/Elder.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FallAlert thumb={thumb} />;
}
