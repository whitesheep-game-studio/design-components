import { SettingsTemplate } from '../common/Settings';

/** WSDS 0.1.8 설정 템플릿의 windows 예제. 동작은 common/Settings.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SettingsTemplate thumb={thumb} />;
}
