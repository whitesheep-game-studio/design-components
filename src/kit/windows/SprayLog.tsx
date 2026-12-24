import { SprayLog } from '../common/Farm';

/** 약 뿌린 기록(Spray log)의 windows 예제. 동작은 common/Farm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SprayLog thumb={thumb} />;
}
