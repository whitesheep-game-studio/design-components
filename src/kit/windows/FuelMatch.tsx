import { FuelMatch } from '../common/Fuel';

/** 기름 맞추기(Fuel match)의 windows 예제. 동작은 common/Fuel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FuelMatch thumb={thumb} />;
}
