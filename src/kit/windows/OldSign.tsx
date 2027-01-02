import { OldSign } from '../common/SignShop';

/** 낡은 간판 떼기(Old sign)의 windows 예제. 동작은 common/SignShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OldSign thumb={thumb} />;
}
