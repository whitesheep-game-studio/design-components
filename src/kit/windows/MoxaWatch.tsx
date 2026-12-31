import { MoxaWatch } from '../common/HanClinic';

/** 뜸 지켜보기(Moxa watch)의 windows 예제. 동작은 common/HanClinic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MoxaWatch thumb={thumb} />;
}
