import { ChokeCare } from '../common/RiceCake';

/** 떡이 걸렸을 때(Choke care)의 windows 예제. 동작은 common/RiceCake.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChokeCare thumb={thumb} />;
}
