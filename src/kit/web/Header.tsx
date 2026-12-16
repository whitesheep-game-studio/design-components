import { SelectionPanel, type PanelProps } from '../SelectionPanel';
import './Header.css';
const defaults = [
  { label: 'WhiteSheep', content: '작은 스튜디오의 이야기' },
  { label: '게임', content: '칸지결 · 한자 학습' },
  { label: '소식', content: '업데이트 소식' },
];
export function Header({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="ww-header-sample" options={options} onChange={onChange} />;
}
export { Header as Demo };
