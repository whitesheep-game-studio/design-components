import { LateRent } from '../common/Gosiwon';

/** 밀린 방값(Late rent)의 windows 예제. 동작은 common/Gosiwon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LateRent thumb={thumb} />;
}
