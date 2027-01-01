import { GearOn } from '../common/Taekwondo';

/** 보호구 차림 보기(Gear on)의 windows 예제. 동작은 common/Taekwondo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GearOn thumb={thumb} />;
}
