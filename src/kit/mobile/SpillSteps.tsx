import { SpillSteps } from '../common/Fuel';

/** 기름을 쏟았을 때(Spill steps)의 mobile 예제. 동작은 common/Fuel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SpillSteps thumb={thumb} />;
}
