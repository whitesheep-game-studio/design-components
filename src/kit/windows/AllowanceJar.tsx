import { AllowanceJar } from '../common/Family';

/** WSDS 1.13.0 Allowance jar 명세의 windows 예제. 동작은 common/Family.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AllowanceJar thumb={thumb} />;
}
