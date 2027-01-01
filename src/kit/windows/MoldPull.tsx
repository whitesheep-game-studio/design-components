import { MoldPull } from '../common/Greengrocer';

/** 곰팡이 핀 과일 치우기(Mold pull)의 windows 예제. 동작은 common/Greengrocer.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MoldPull thumb={thumb} />;
}
