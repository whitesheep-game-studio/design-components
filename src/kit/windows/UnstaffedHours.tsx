import { UnstaffedHours } from '../common/StudyCafe';

/** 무인 시간 알림(Unstaffed hours)의 windows 예제. 동작은 common/StudyCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <UnstaffedHours thumb={thumb} />;
}
