import { HookStuck } from '../common/FishingBoat';

/** 박힌 바늘(Hook stuck)의 windows 예제. 동작은 common/FishingBoat.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HookStuck thumb={thumb} />;
}
