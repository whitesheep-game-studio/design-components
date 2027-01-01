import { BoilNote } from '../common/Greengrocer';

/** 데쳐 먹는 나물 알려 드리기(Boil note)의 windows 예제. 동작은 common/Greengrocer.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BoilNote thumb={thumb} />;
}
