import { PatchTest } from '../common/Salon';

/** 피부 시험(Patch test)의 windows 예제. 동작은 common/Salon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PatchTest thumb={thumb} />;
}
