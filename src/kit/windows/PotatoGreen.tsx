import { PotatoGreen } from '../common/Greengrocer';

/** 싹 난 감자 골라내기(Potato green)의 windows 예제. 동작은 common/Greengrocer.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PotatoGreen thumb={thumb} />;
}
