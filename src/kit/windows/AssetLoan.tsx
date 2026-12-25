import { AssetLoan } from '../common/Storage';

/** 장비 빌려주기(Asset loan)의 windows 예제. 동작은 common/Storage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AssetLoan thumb={thumb} />;
}
