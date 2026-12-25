import { TimeCorrection } from '../common/Attend';

/** 출퇴근 고치기(Time correction)의 windows 예제. 동작은 common/Attend.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TimeCorrection thumb={thumb} />;
}
