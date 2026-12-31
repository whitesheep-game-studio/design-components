import { HerbAsk } from '../common/HanClinic';

/** 먹는 약 묻기(Herb ask)의 windows 예제. 동작은 common/HanClinic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HerbAsk thumb={thumb} />;
}
