import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '홈', content: '최근 사용한 단어장' },
  { label: '단어장', content: '기초 한자 · 80자' },
  { label: '설정', content: '자동 저장 켜짐' },
];
export function NavigationPane({ options = defaults, onChange }: PanelProps = {}) {
  return (
    <SelectionPanel className="wn-navigation-pane-sample" options={options} onChange={onChange} vertical />
  );
}
export { NavigationPane as Demo };
