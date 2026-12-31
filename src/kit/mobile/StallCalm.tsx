import { StallCalm } from '../common/DriveSchool';

/** 시동 꺼졌을 때(Stall calm)의 mobile 예제. 동작은 common/DriveSchool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StallCalm thumb={thumb} />;
}
