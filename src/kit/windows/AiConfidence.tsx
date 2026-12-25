import { AiConfidence } from '../common/Assist';

/** AI 확신 정도(AI confidence)의 windows 예제. 동작은 common/Assist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AiConfidence thumb={thumb} />;
}
