import { LabNotebook } from '../common/Lab';

/** 연구 노트(Lab notebook)의 windows 예제. 동작은 common/Lab.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LabNotebook thumb={thumb} />;
}
