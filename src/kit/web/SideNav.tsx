import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '시작하기', content: '사용 안내' },
  { label: '설치', content: '스토어에서 칸지결을 받으세요.' },
  { label: '설정', content: '학습 목표를 정하세요.' },
];
export function SideNav({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="ww-side-nav-sample" options={options} onChange={onChange} vertical />;
}
export { SideNav as Demo };
