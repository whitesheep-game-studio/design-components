import { ToothConfirm } from '../common/Dental';

/** 뽑을 이 확인(Tooth confirm)의 windows 예제. 동작은 common/Dental.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ToothConfirm thumb={thumb} />;
}
