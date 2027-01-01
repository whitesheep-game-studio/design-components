import { TwinCheck } from '../common/PhoneFix';

/** 맡길 때와 찾을 때 비교(Twin check)의 windows 예제. 동작은 common/PhoneFix.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TwinCheck thumb={thumb} />;
}
