import { SkillMatch } from '../common/Career';

/** 맞는 점 보기(Skill match)의 windows 예제. 동작은 common/Career.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SkillMatch thumb={thumb} />;
}
