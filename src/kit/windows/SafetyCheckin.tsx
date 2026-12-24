import { SafetyCheckin } from '../common/Safety';

/** 안부 확인(Safety check-in)의 windows 예제. 동작은 common/Safety.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SafetyCheckin thumb={thumb} />;
}
