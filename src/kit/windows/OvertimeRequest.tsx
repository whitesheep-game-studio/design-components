import { OvertimeRequest } from '../common/Attend';

/** 더 일하기 부탁(Overtime request)의 windows 예제. 동작은 common/Attend.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OvertimeRequest thumb={thumb} />;
}
