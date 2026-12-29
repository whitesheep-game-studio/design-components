import { TteokKeep } from '../common/RiceCake';

/** 떡 두는 법(Rice cake keep)의 windows 예제. 동작은 common/RiceCake.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TteokKeep thumb={thumb} />;
}
