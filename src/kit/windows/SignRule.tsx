import { SignRule } from '../common/SignShop';

/** 간판 허가 묻기(Sign rule)의 windows 예제. 동작은 common/SignShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SignRule thumb={thumb} />;
}
