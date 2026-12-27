import { useId } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import './office.css';

/* WSDS 1.27.0 병원 업무·물류·구매·원가 관리가 함께 쓰는 작은 조각이다. 나머지는 desk.tsx 것을 쓴다. */

/** 둘 가운데 하나. 잘못이 있으면 묶음에 이어 준다. data-n 으로 첫 빈 곳을 찾는다. */
export function Pair({ legend, n, on, onPick, yes = '맞아요', no = '달라요', err, children }: { legend: ReactNode; n: string | number; on?: boolean; onPick: (v: boolean) => void; yes?: string; no?: string; err?: string | false; children?: ReactNode }) {
  const id = useId();
  return <fieldset data-n={n} className="fa-set of-term" aria-describedby={err ? id : undefined}><legend>{legend}</legend>{children}<div className="dk-pair">{[true, false].map((v) => <label key={String(v)} className="ai-chip"><input type="radio" className="wc-visually-hidden" name={`${id}r`} checked={on === v} onChange={() => onPick(v)} /><Icon name={v ? 'check' : 'close'} size={18} />{v ? yes : no}</label>)}</div>{err && <small id={id} className="cr-warn">{err}</small>}</fieldset>;
}

/** 나눈 막대. 같은 수를 옆에 글로 써야 한다. mark 는 한도나 목표이다. */
export const Bar = ({ parts, all, mark, over }: { parts: number[]; all: number; mark?: number; over?: boolean }) => (
  <div className="of-bar" aria-hidden="true" data-over={over ? '' : undefined}>{parts.map((p, i) => <i key={i} style={{ width: `${Math.max(0, Math.min(100, (p / all) * 100))}%` }} />)}{mark !== undefined && <span style={{ left: `${Math.min(100, (mark / all) * 100)}%` }} />}</div>
);

/** 2026-12-25 에서 n 일 뒤. */
export const day = (n: number, weekday = true) => new Date(2026, 11, 25 + n).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: weekday ? 'long' : undefined });
export const dayOf = (iso: string) => new Date(`${iso}T00:00`).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' });
/** 오전 9시 30분 */
export const clock = (m: number) => `${m < 720 ? '오전' : '오후'} ${(Math.floor(m / 60) + 11) % 12 + 1}시${m % 60 ? ` ${m % 60}분` : ''}`;
