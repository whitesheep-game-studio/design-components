import { DispatchBoard } from '../common/Logistics';

/** 배차하기(Dispatch board)의 windows 예제. 동작은 common/Logistics.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DispatchBoard thumb={thumb} />;
}
