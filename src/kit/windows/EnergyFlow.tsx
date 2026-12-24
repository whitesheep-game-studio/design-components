import { EnergyFlow } from '../common/SmartHome';

/** 집 전기 흐름(Energy flow)의 windows 예제. 동작은 common/SmartHome.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EnergyFlow thumb={thumb} />;
}
