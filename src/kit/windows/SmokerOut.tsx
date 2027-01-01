import { SmokerOut } from '../common/Apiary';

/** 훈연기 끄기(Smoker out)의 windows 예제. 동작은 common/Apiary.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SmokerOut thumb={thumb} />;
}
