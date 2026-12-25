import { useId } from 'react';
import type { ReactNode, RefObject } from 'react';
import { Pick } from './Place';
import './crew.css';

/* WSDS 1.28.0 인사·근태·재고 관리가 함께 쓰는 작은 조각이다. 나머지는 desk.tsx 와 office.tsx 것을 쓴다. */

export type Box = HTMLInputElement & HTMLTextAreaElement;
export type Way = { k: string; title: ReactNode; note?: ReactNode; off?: boolean };

/** 하나를 고르는 묶음. 못 고르는 것은 숨기지 않고 까닭을 note 에 쓴다. 잘못이 있으면 묶음에 이어 준다. */
export function Choose({ legend, ways, on, onPick, err, area }: { legend: string; ways: Way[]; on: string; onPick: (k: string) => void; err?: string | false; area?: RefObject<HTMLFieldSetElement | null> }) {
  const id = useId();
  return <fieldset ref={area} className="fa-set" aria-describedby={err ? `${id}e` : undefined}><legend>{legend}</legend><div className="sv-picks">{ways.map((w) => <Pick key={w.k} name={`${id}w`} on={on === w.k} off={w.off} onPick={() => onPick(w.k)} title={w.title} note={w.note} />)}</div>{err && <small id={`${id}e`} className="cr-warn">{err}</small>}</fieldset>;
}

/** 묶음의 첫 고르기로 초점을 옮긴다. */
export const first = (r: RefObject<HTMLElement | null>) => r.current?.querySelector<HTMLElement>('input:not(:disabled)')?.focus();
/** 90 → 1시간 30분 */
export const hours = (m: number) => [Math.floor(m / 60) ? `${Math.floor(m / 60)}시간` : '', m % 60 ? `${m % 60}분` : ''].filter(Boolean).join(' ') || '0시간';
/** "09:30" → 570. 비었으면 NaN 이다. */
export const mins = (t: string) => (/^\d\d:\d\d$/.test(t) ? Number(t.slice(0, 2)) * 60 + Number(t.slice(3)) : NaN);
export const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000) + 1;
export const digits = (v: string) => v.replace(/\D/g, '');
