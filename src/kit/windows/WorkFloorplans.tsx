import { WorkFloorplans } from '../common/Rules';

/** 업무 화면 틀 7종(Work floorplans)의 windows 예제. 동작은 common/Rules.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkFloorplans thumb={thumb} />;
}
