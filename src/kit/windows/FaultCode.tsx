import { FaultCode } from '../common/Garage';

/** 고장 코드 읽기(Fault code)의 windows 예제. 동작은 common/Garage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FaultCode thumb={thumb} />;
}
