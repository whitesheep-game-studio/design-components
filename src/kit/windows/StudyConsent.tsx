import { StudyConsent } from '../common/Lab';

/** 연구 참여 동의(Study consent)의 windows 예제. 동작은 common/Lab.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StudyConsent thumb={thumb} />;
}
