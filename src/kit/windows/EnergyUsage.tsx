import { EnergyUsage } from '../common/SmartHome';

/** 전기 사용량(Energy usage)의 windows 예제. 동작은 common/SmartHome.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EnergyUsage thumb={thumb} />;
}
