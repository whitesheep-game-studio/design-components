import { SelectionPanel, type PanelProps } from '../SelectionPanel';
import './AppBar.css';
const defaults = [
  { label: '칸지결', content: '오늘의 한자 · 水' },
  { label: '찾기', content: '최근 검색 · 河' },
  { label: '설정', content: '학습 목표 · 10자' },
];
export function AppBar({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wm-app-bar-sample" options={options} onChange={onChange} />;
}
export { AppBar as Demo };
