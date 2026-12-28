import { useId } from 'react';
import type { ReactNode, RefObject } from 'react';
import { Icon } from '../Icon';
import { Bar } from './office';
import './club.css';

/* WSDS 1.29.0 회의·프로젝트, 설문·양식, 마케팅, 가게 운영이 함께 쓰는 작은 조각이다. 나머지는 desk.tsx, office.tsx, crew.tsx 것을 쓴다. */

/** 이름이 붙은 고르기 칸. 고를 것이 넷을 넘거나 줄마다 되풀이될 때 쓴다. hide 이면 이름을 읽기만 한다. */
export function Sel({ label, value, all, onChange, err, at, hide, hint }: { label: string; value: string; all: (string | [string, string])[]; onChange: (v: string) => void; err?: string | false; at?: RefObject<HTMLSelectElement | null>; hide?: boolean; hint?: string }) {
  const id = useId();
  return <div className="ai-field"><label htmlFor={id} className={hide ? 'wc-visually-hidden' : undefined}>{label}</label><select ref={at} id={id} className="ws-select cb-sel" value={value} aria-invalid={err ? true : undefined} aria-describedby={err || hint ? `${id}h` : undefined} onChange={(e) => onChange(e.target.value)}>{all.map((x) => { const [v, t] = typeof x === 'string' ? [x, x] : x; return <option key={v} value={v}>{t}</option>; })}</select>{(err || hint) && <small id={`${id}h`} className={err ? 'cr-warn' : ''}>{err || hint}</small>}</div>;
}

/** 끌지 않고 차례를 바꾸는 두 버튼. 이름에 무엇을 옮기는지 넣는다. 끝에서는 막지만 초점은 잃지 않는다. */
export const UpDown = ({ what, i, n, onMove }: { what: string; i: number; n: number; onMove: (to: number) => void }) => <span className="cb-move">{([['위로', -1, 'arrow_upward'], ['아래로', 1, 'arrow_downward']] as const).map(([t, d, icon]) => <button key={t} type="button" className="wc-icon-btn" aria-label={`${what}, ${t}`} aria-disabled={i + d < 0 || i + d >= n || undefined} onClick={() => { if (i + d >= 0 && i + d < n) onMove(i + d); }}><Icon name={icon} size={20} /></button>)}</span>;

/** 이름과 수가 위, 막대가 아래. 막대가 말하는 것은 모두 글로도 쓴다. */
export const Meter = ({ name, text, parts, all, mark, over, children }: { name: ReactNode; text: ReactNode; parts: number[]; all: number; mark?: number; over?: boolean; children?: ReactNode }) => <div className="of-meter"><p><b>{name}</b><span>{text}</span></p><Bar parts={parts} all={all} mark={mark} over={over} />{children}</div>;

/** 목록의 하나를 i 에서 to 로 옮긴다. */
export const shift = <T,>(list: T[], i: number, to: number) => { const l = [...list]; l.splice(to, 0, ...l.splice(i, 1)); return l; };
export const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
