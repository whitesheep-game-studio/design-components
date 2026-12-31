import { TryFit } from '../common/Mending';

/** 입어 보고 내주기(Try fit)의 windows 예제. 동작은 common/Mending.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TryFit thumb={thumb} />;
}
