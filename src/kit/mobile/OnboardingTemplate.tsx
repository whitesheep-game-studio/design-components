import { OnboardingTemplate } from '../common/Templates';

/** WSDS 1.1.0 화면 템플릿의 mobile 예제. 동작은 common/Templates.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OnboardingTemplate thumb={thumb} />;
}
