import { TeamProject } from '../common/Campus';

/** 함께 하는 과제(Team project)의 windows 예제. 동작은 common/Campus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TeamProject thumb={thumb} />;
}
