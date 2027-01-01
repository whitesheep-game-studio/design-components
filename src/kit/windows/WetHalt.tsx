import { WetHalt } from '../common/PhoneFix';

/** 젖은 폰 살리기(Wet halt)의 windows 예제. 동작은 common/PhoneFix.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WetHalt thumb={thumb} />;
}
