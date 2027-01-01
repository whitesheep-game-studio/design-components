import { TradeLock } from '../common/PhoneFix';

/** 중고폰 들이기 전에 보기(Trade lock)의 windows 예제. 동작은 common/PhoneFix.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TradeLock thumb={thumb} />;
}
