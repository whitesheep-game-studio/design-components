import { useId } from 'react';
import type { ReactNode, RefObject } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { Notice } from './States';
import type { Demo } from './States';
import type { useSend } from './send';
import './common.css';
import './svc.css';
import './study.css';
import './ops.css';
import './town.css';
import './craft.css';
import './city.css';
import './fair.css';
import './field.css';
import './deed.css';
import './core.css';
import './trail.css';
import './daily.css';
import './living.css';
import './outing.css';
import './desk.css';

/* WSDS 1.26.0 고객·영업·외주·무역 관리가 함께 쓰는 작은 조각이다. */

export type P = { thumb?: boolean };
type Ref<T extends HTMLElement> = RefObject<T | null>;

/** 그려진 뒤에 초점을 옮긴다. */
export const see = (r: { current: HTMLElement | null }) => setTimeout(() => r.current?.focus());
export const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
/** 숫자만 남긴다. 비었으면 0 이다. */
export const num = (v: string) => Number(v.replace(/\D/g, ''));
export const comma = (n: number) => n.toLocaleString('ko-KR');

export const Head = ({ at, title, sub, over, big }: { at: Ref<HTMLHeadingElement>; title: ReactNode; sub?: ReactNode; over?: ReactNode; big?: boolean }) => (
  <div>{over && <p className="wc-muted">{over}</p>}<h3 ref={at} tabIndex={-1} className={big ? 'lv-head' : undefined}>{title}</h3>{sub && <p className="wc-muted">{sub}</p>}</div>
);

export const Off = ({ demo, text }: { demo: Demo; text: string }) => (demo.is('offline') ? <Notice kind="offline" title="인터넷이 끊겼어요" text={text} /> : null);

export const Line = ({ icon, warn, children }: { icon: IconName; warn?: boolean; children: ReactNode }) => <p className="lv-line" data-warn={warn ? '' : undefined}><Icon name={icon} size={20} /><span>{children}</span></p>;

/** 이름이 있는 칩 묶음. 잘못이 있으면 묶음에 이어 준다. */
export function Chips({ legend, all, on, onPick, err, area }: { legend: string; all: string[]; on: string[]; onPick: (v: string) => void; err?: string | false; area?: Ref<HTMLFieldSetElement> }) {
  const id = useId();
  return <fieldset ref={area} className="fa-set" aria-describedby={err ? id : undefined}><legend>{legend}</legend><div className="ai-ways">{all.map((x) => <button key={x} type="button" className="ai-chip" aria-pressed={on.includes(x)} onClick={() => onPick(x)}>{x}</button>)}</div>{err && <small id={id} className="cr-warn">{err}</small>}</fieldset>;
}

/** 이름과 도움말이 이어진 한 칸. */
export function Field({ label, value, onChange, hint, err, at, unit, type = 'text', rows, short, deci }: { label: string; value: string; onChange: (v: string) => void; hint?: string; err?: string | false; at?: Ref<HTMLInputElement & HTMLTextAreaElement>; unit?: string; type?: string; rows?: number; short?: boolean; /** 소수점을 쓰는 숫자 */ deci?: boolean }) {
  const id = useId();
  const all = { id, value, 'aria-invalid': err ? true : undefined, 'aria-describedby': hint || err ? `${id}h` : undefined, onChange: (e: { target: { value: string } }) => onChange(e.target.value) };
  return <div className="ai-field"><label htmlFor={id}>{label}</label>{rows ? <textarea ref={at} className="wc-input" rows={rows} {...all} /> : unit ? <span className="dk-unit"><input ref={at} className="wc-input ci-short" inputMode={deci ? 'decimal' : 'numeric'} {...all} />{unit}</span> : <input ref={at} type={type} className={`wc-input${short ? ' ci-short' : ''}`} {...all} />}{(hint || err) && <small id={`${id}h`} className={err ? 'cr-warn' : ''}>{err || hint}</small>}</div>;
}

export const Kv = ({ rows }: { rows: [string, ReactNode][] }) => <dl className="tr-kv">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

/** 지우거나 옮긴 바로 뒤에 되돌리는 줄. */
export const Undo = ({ at, text, onBack }: { at: Ref<HTMLButtonElement>; text: string; onBack: () => void }) => <p className="wc-row"><span className="ai-grow">{text}</span><button ref={at} className="wc-btn is-outline" onClick={onBack}>되돌리기</button></p>;

/** 보내는 버튼. 끊기면 막고, 하는 중에는 말이 바뀌고 두 번 눌리지 않는다. */
export const Go = ({ send, demo, label, busy, again, off, onGo, name }: { send: ReturnType<typeof useSend>; demo: Demo; label: string; busy: string; again?: string; off?: boolean; onGo: () => void; name?: string }) => (
  <button className="wc-btn is-filled tw-start" aria-label={send.busy ? undefined : name} disabled={off || demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (!send.busy) onGo(); }}>{send.busy ? busy : send.failed ? (again ?? '다시 하기') : label}</button>
);

export const Check = ({ on, onFlip, title, note, end, sw }: { on: boolean; onFlip: () => void; title: ReactNode; note?: ReactNode; end?: ReactNode; sw?: boolean }) => <label className="tr-switch dk-check"><input type="checkbox" role={sw ? 'switch' : undefined} checked={on} onChange={onFlip} /><span className="ai-grow"><b>{title}</b>{note && <small>{note}</small>}</span>{end}</label>;
