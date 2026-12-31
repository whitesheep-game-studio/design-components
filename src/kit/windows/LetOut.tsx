import { LetOut } from '../common/Mending';

/** 늘릴 수 있나 보기(Let out)의 windows 예제. 동작은 common/Mending.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LetOut thumb={thumb} />;
}
