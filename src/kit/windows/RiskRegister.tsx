import { RiskRegister } from '../common/Project';

/** 걱정거리 살피기(Risk register)의 windows 예제. 동작은 common/Project.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RiskRegister thumb={thumb} />;
}
