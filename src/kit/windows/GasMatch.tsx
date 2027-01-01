import { GasMatch } from '../common/AirCon';

/** 냉매 맞춰 넣기(Gas match)의 windows 예제. 동작은 common/AirCon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GasMatch thumb={thumb} />;
}
