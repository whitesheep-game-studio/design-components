import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '전체', content: '山　水　火　木' },
  { label: '즐겨찾기', content: '★ 山' },
  { label: '휴지통', content: '비어 있음' },
];
export function Sidebar({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wx-sidebar-sample" options={options} onChange={onChange} vertical />;
}
export { Sidebar as Demo };
