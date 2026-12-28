import { TankLevel } from '../common/Fuel';

/** 탱크 남은 양(Tank level)의 windows 예제. 동작은 common/Fuel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TankLevel thumb={thumb} />;
}
