import { HemMark } from '../common/Mending';

/** 밑단 정하기(Hem mark)의 windows 예제. 동작은 common/Mending.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HemMark thumb={thumb} />;
}
