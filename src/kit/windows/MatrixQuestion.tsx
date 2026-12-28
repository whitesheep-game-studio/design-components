import { MatrixQuestion } from '../common/Survey';

/** 표로 묻기(Matrix question)의 windows 예제. 동작은 common/Survey.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MatrixQuestion thumb={thumb} />;
}
