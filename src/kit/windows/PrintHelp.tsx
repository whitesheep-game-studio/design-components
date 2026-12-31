import { PrintHelp } from '../common/StudyCafe';

/** 프린터 도움(Print help)의 windows 예제. 동작은 common/StudyCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PrintHelp thumb={thumb} />;
}
