import { OnboardingChecklist } from '../common/People';

/** WSDS 1.11.0 Onboarding checklist 명세의 windows 예제. 동작은 common/People.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OnboardingChecklist thumb={thumb} />;
}
