import { ExitPath } from '../common/Gosiwon';

/** 나가는 길 비우기(Exit path)의 windows 예제. 동작은 common/Gosiwon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ExitPath thumb={thumb} />;
}
