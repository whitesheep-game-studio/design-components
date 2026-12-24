import { EmergencyCard } from '../common/Safety';

/** 응급 정보 카드(Emergency card)의 windows 예제. 동작은 common/Safety.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EmergencyCard thumb={thumb} />;
}
