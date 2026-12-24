import { ContractReader } from '../common/Legal';

/** 계약서 쉽게 읽기(Contract reader)의 windows 예제. 동작은 common/Legal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ContractReader thumb={thumb} />;
}
