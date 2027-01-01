import { HeatLift } from '../common/PhoneFix';

/** 화면 데워 열기(Heat lift)의 windows 예제. 동작은 common/PhoneFix.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HeatLift thumb={thumb} />;
}
