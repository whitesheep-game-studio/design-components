import { EmergencyCall } from '../common/Safety';

/** 119 신고 도우미(Emergency call helper)의 windows 예제. 동작은 common/Safety.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EmergencyCall thumb={thumb} />;
}
