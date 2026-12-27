import { PayrollRun } from '../common/Staff';

/** 월급 넘기기 전 확인(Payroll run)의 windows 예제. 동작은 common/Staff.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PayrollRun thumb={thumb} />;
}
