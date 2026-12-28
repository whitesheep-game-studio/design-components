import { TuitionBill } from '../common/Campus';

/** 등록금 내기(Tuition bill)의 windows 예제. 동작은 common/Campus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TuitionBill thumb={thumb} />;
}
