import { SelectionPanel, type PanelProps } from '../SelectionPanel';
import './BottomTabs.css';
const defaults = [
  { label: '학습', content: '오늘의 한자 · 水' },
  { label: '단어장', content: '저장한 한자 24개' },
  { label: '통계', content: '연속 학습 7일' },
];
export function BottomTabs({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wm-bottom-tabs-sample" options={options} onChange={onChange} />;
}
export { BottomTabs as Demo };
