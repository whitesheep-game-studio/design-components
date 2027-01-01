import { GirthCheck } from '../common/Riding';

/** 뱃대끈 다시 조이기(Girth check)의 mobile 예제. 동작은 common/Riding.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GirthCheck thumb={thumb} />;
}
