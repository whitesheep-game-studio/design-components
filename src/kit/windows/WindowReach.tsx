import { WindowReach } from '../common/Cleaning';

/** 높은 창 닦기(Window reach)의 windows 예제. 동작은 common/Cleaning.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WindowReach thumb={thumb} />;
}
