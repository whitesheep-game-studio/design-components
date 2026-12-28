import { ControlledCount } from '../common/Pharmacy';

/** 따로 세는 약(Controlled count)의 windows 예제. 동작은 common/Pharmacy.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ControlledCount thumb={thumb} />;
}
