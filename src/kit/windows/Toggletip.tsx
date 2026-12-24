import { Toggletip } from '../common/Assist';

/** 눌러서 여는 설명(Toggletip)의 windows 예제. 동작은 common/Assist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Toggletip thumb={thumb} />;
}
