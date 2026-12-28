import { DispenseCheck } from '../common/Pharmacy';

/** 조제 확인(Dispense check)의 windows 예제. 동작은 common/Pharmacy.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DispenseCheck thumb={thumb} />;
}
