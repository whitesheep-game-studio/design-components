import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '한자', content: '海' },
  { label: '훈음', content: '바다 해' },
  { label: '예문', content: '海外 · 해외' },
];
export function SegmentedControl({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wx-segmented-control-sample" options={options} onChange={onChange} />;
}
export { SegmentedControl as Demo };
