import { SkillSlot } from '../common/Game';

/** WSDS 1.2.0 Skill slot 명세의 mobile 예제. 동작은 common/Game.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SkillSlot thumb={thumb} />;
}
