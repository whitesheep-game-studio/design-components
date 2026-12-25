import { WorkInstruction } from '../common/Factory';

/** 작업 표준 보기(Work instruction)의 windows 예제. 동작은 common/Factory.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkInstruction thumb={thumb} />;
}
