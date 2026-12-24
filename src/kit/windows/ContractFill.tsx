import { ContractFill } from '../common/Legal';

/** 계약서 채우기(Contract fill-in)의 windows 예제. 동작은 common/Legal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ContractFill thumb={thumb} />;
}
