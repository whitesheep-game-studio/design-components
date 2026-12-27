import { LeaveBalance } from '../common/Attend';

/** 남은 휴가(Leave balance)의 windows 예제. 동작은 common/Attend.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LeaveBalance thumb={thumb} />;
}
