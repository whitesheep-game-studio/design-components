import { CoffinCarry } from '../common/FuneralHall';

/** 관 함께 들기(Coffin carry)의 windows 예제. 동작은 common/FuneralHall.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CoffinCarry thumb={thumb} />;
}
