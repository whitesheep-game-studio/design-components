import { PassHours } from '../common/StudyCafe';

/** 이용권 시간 맞추기(Pass hours)의 windows 예제. 동작은 common/StudyCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PassHours thumb={thumb} />;
}
