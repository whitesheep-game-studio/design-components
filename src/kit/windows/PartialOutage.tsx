import { PartialOutage } from '../common/Rules';

/** 일부만 안 될 때(Partial outage)의 windows 예제. 동작은 common/Rules.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PartialOutage thumb={thumb} />;
}
