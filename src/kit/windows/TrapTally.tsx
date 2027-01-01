import { TrapTally } from '../common/PestControl';

/** 끈끈이 세기(Trap tally)의 windows 예제. 동작은 common/PestControl.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TrapTally thumb={thumb} />;
}
