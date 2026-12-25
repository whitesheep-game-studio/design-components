import { GroupMaker } from '../common/Classroom';

/** 모둠 나누기(Group maker)의 windows 예제. 동작은 common/Classroom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GroupMaker thumb={thumb} />;
}
