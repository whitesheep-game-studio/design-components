import { SelectionPanel, type PanelProps } from '../SelectionPanel';

const defaults = [
  { label: '훈음', content: '水 물 수' },
  { label: '부수', content: '水 · 4획' },
  { label: '예문', content: '水泳 수영' },
];
export function SegmentedControl({ options = defaults, onChange }: PanelProps = {}) {
  return <SelectionPanel className="wm-segmented-control-sample" options={options} onChange={onChange} />;
}
export { SegmentedControl as Demo };
