import { SafetyPermit } from '../common/Factory';

/** 위험 작업 허가(Safety permit)의 windows 예제. 동작은 common/Factory.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SafetyPermit thumb={thumb} />;
}
