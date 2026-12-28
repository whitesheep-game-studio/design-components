import { ScaleQuestion } from '../common/Survey';

/** 숫자로 묻기(Scale question)의 windows 예제. 동작은 common/Survey.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ScaleQuestion thumb={thumb} />;
}
