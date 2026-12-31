import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Chips, Field, Go, Head, Line, Off, comma, flip, see } from './desk';
import type { P } from './desk';
import { useSend } from './send';
import { States, useDemoState } from './States';
import type { Demo } from './States';
import './trail.css';
import './living.css';
import './florist.css';
import './gym.css';
import './fuel.css';
import './butcher.css';
import './fish.css';
import './sidedish.css';
import './pcroom.css';
import './bowling.css';
import './studycafe.css';
import './gosiwon.css';
import './hanclinic.css';
import './bathhouse.css';
import './songroom.css';
import './driveschool.css';
import './golfrange.css';
import './printshop.css';

/*
 * WSDS 1.66.0 인쇄소 8종.
 * 가게와 사람, 종이와 수는 지어낸 예시다. 기준과 간격, 볼 차례는 가게가 정하고 앱이 넘긴다.
 * 화면은 파일이나 기계가 괜찮다고 정하지 않고, 누구의 잘못인지 쓰지 않는다.
 */

export const Hush = ({ thumb, children }: { thumb: boolean; children: string }) => (thumb ? null : <p className="wc-visually-hidden" role="status">{children}</p>);
/** 적는 일은 끊겨도 할 수 있다. 이어지면 보낸다. */
export const keep = (demo: Demo): Demo => (demo.is('offline') ? { ...demo, is: () => false } : demo);
export const Btn = ({ children, onClick, main, off }: { children: ReactNode; onClick: () => void; main?: boolean; off?: boolean }) => <button className={`wc-btn ${main ? 'is-filled' : 'is-outline'} tw-start`} disabled={off} onClick={onClick}>{children}</button>;
export const Fail = ({ on, children }: { on: boolean; children: string }) => (on ? <Line icon="error" warn>{children}</Line> : null);
export const Call = ({ no, thumb, name, calm }: { no: string; thumb: boolean; name?: string; /** 가장 급한 전화가 아닐 때 */ calm?: boolean }) => <a className={`wc-btn ${calm ? 'is-outline' : 'is-danger'} tw-start`} href={`tel:${no}`} tabIndex={thumb ? -1 : undefined} onClick={(e) => e.preventDefault()}>{`${name ? `${name} ` : ''}${no}에 전화`}</a>;
export const Count = ({ name, n, min = 0, max, step = 1, unit, thumb, onSet }: { name: string; n: number; min?: number; max: number; step?: number; unit: string; thumb: boolean; onSet: (n: number) => void }) => { const to = (d: number) => onSet(Math.round((n + d) * 10) / 10); return <div className="km-line"><span>{name}</span><span className="km-count" role="group" aria-label={name}><button aria-label={`${name} 줄이기`} disabled={n <= min} tabIndex={thumb ? -1 : undefined} onClick={() => to(-step)}>−</button><b aria-live="polite">{n}{unit}</b><button aria-label={`${name} 늘리기`} disabled={n >= max} tabIndex={thumb ? -1 : undefined} onClick={() => to(step)}>+</button></span></div>; };

/** 값 한 묶음과 견본 상태를 함께 든다. 견본 상태에서 누르면 그 값에서 이어 간다. */
export function useDesk<T extends object>(init: () => T, at: (state: string) => Partial<T>) {
  const [v, setV] = useState<T>(init);
  const title = useRef<HTMLHeadingElement>(null);
  const demo = useDemoState((s) => { setV({ ...init(), ...at(s) }); send.reset(); });
  const send = useSend(demo, title);
  const go = (p: Partial<T>, move = true) => { if (demo.state !== 'normal') demo.back(); setV({ ...v, ...p }); send.reset(); if (move) see(title); };
  return { v, go, demo, send, title };
}

/* ── 받은 파일 보기 ── */

export type FileIssue = 'bleed' | 'photo' | 'edge' | 'color' | 'font';
type FileAnswer = 'new' | 'asis';

/** 이상한 것을 하나씩 손님에게 묻고, 새로 부탁할 것은 모아서 한 번에 보낸다. 말없이 고치지 않는다. */
export function PrintFile({ thumb = false, issues = ['bleed', 'photo', 'edge'], bleed = 3, safe = 1, dots = 480, wide = 60, need = 300 }: P & { issues?: FileIssue[]; /** 자를 선 밖으로 나가야 하는 길이(mm) */ bleed?: number; /** 글자와 자를 선 사이(mm) */ safe?: number; /** 사진의 가로 점 수 */ dots?: number; /** 사진이 놓인 너비(mm) */ wide?: number; /** 1인치에 있어야 하는 점 수 */ need?: number } = {}) {
  type V = { list: FileIssue[]; step: 'check' | 'list' | 'sent' | 'unread'; at: number; said: Partial<Record<FileIssue, FileAnswer>> };
  const { v, go, demo, send, title } = useDesk<V>(() => ({ list: issues, step: 'check', at: 0, said: {} }), (s) => (({ photo: { list: ['photo'] }, edge: { list: ['edge'] }, color: { list: ['color'] }, font: { list: ['font'] }, asis: { list: ['bleed'], step: 'list', said: { bleed: 'asis' } }, asking: { step: 'list', said: { bleed: 'new', photo: 'new', edge: 'asis' } }, failed: { step: 'list', said: { bleed: 'new', photo: 'new', edge: 'asis' } }, asked: { step: 'sent', said: { bleed: 'new', photo: 'new', edge: 'asis' } }, fine: { list: [], step: 'list' }, unread: { step: 'unread' } }) as Record<string, Partial<V>>)[s] ?? {});
  const ppi = Math.round(dots / (wide / 25.4));
  const WORD: Record<FileIssue, [string, string, string]> = {
    bleed: ['도련', '색이 자를 선에서 끝나요', `자를 선 밖으로 ${bleed}mm가 더 있어야 해요. 이대로 하면 끝에 흰 줄이 보일 수 있어요`],
    photo: ['사진', '사진이 흐리게 나올 수 있어요', `놓인 크기에서 1인치에 ${ppi}점이에요. ${need}점이 알맞고, 늘릴수록 흐려져요`],
    edge: ['글자', `전화번호가 자를 선에서 ${safe}mm예요`, `자를 때 조금 밀리면 잘려요. ${bleed}mm는 띄워요`],
    color: ['색', '화면에 쓰는 색으로 만들었어요', '밝은 파랑과 초록이 탁하게 나올 수 있어요. 시안으로 보여 줘요'],
    font: ['글꼴', '글꼴 하나가 빠졌어요', '이대로 찍으면 글자 모양이 바뀌어요. 글꼴을 넣은 파일을 다시 받아요'],
  };
  const now = v.step === 'check' ? v.list[v.at] : undefined, ask = v.list.filter((k) => v.said[k] === 'new');
  const say = now ? WORD[now][1] : v.step === 'unread' ? '파일을 열지 못했어요' : v.step === 'sent' ? `${ask.length}가지를 부탁했어요` : ask.length ? `${ask.length}가지를 한 번에 부탁해요` : v.list.length ? '손님 말대로 이대로 해요' : '본 것에 이상이 없어요';
  const sub = now ? WORD[now][2] : v.step === 'unread' ? '이상이 없는 것으로 치지 않아요. 파일을 다시 받아요' : v.step === 'sent' ? '새 파일이 오면 처음부터 다시 봐요' : ask.length ? '새 파일이 올 때까지 찍지 않아요' : '다음은 손님과 시안을 읽어요';
  const answer = (a: FileAnswer) => go({ said: { ...v.said, [now!]: a }, ...(v.at + 1 < v.list.length ? { at: v.at + 1 } : { step: 'list' }) });
  const on = (k: FileIssue) => (now === k ? 'now' : v.list.includes(k) && v.step !== 'unread' ? 'bad' : undefined);
  return (
    <States demo={demo} thumb={thumb} more={{ photo: '흐린 사진', edge: '글자가 끝에 붙음', color: '화면 색', font: '글꼴이 빠짐', asis: '이대로 하기', asking: '부탁할 것 모음', asked: '부탁했음', fine: '이상 없음', unread: '못 읽음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={now ? `명함, 물을 것 ${v.list.length}가지 가운데 ${v.at + 1}번째` : '하늘꽃집 명함, 90×50mm'} title={say} sub={sub} big={!!now || v.step === 'unread'} />
        <Off demo={demo} text="고른 답은 이 기기에 있어요. 이어지면 부탁을 보내요." />
        <svg className="gy-pic pr-pic pn-pic" viewBox="0 0 420 252" role="img" aria-label={v.step === 'unread' ? '열지 못한 파일' : `명함 파일 그림. ${now ? `${WORD[now][0]} 자리에 굵은 표시` : '바깥은 도련, 안쪽은 글자를 둘 곳'}`}>
          {v.step === 'unread' ? <><path className="gr-hole" d="M110 26H270L310 66V226H110Z" /><text className="pn-big" x="210" y="150" textAnchor="middle">?</text></> : <>
            <rect className="pn-bleed" data-k={on('bleed')} x="14" y="14" width="392" height="224" /><rect className="pn-ink" data-k={v.list.includes('bleed') ? 'short' : undefined} x={v.list.includes('bleed') ? 34 : 14} y={v.list.includes('bleed') ? 34 : 14} width={v.list.includes('bleed') ? 352 : 392} height={v.list.includes('bleed') ? 184 : 224} />
            <rect className="pn-cut" x="34" y="34" width="352" height="184" /><rect className="pn-safe" x="54" y="54" width="312" height="144" />
            <g className="pn-shot" data-k={on('photo')}><rect x="68" y="68" width="124" height="92" /><path d="M72 154L108 108L134 138L152 118L188 154Z" /><circle cx="164" cy="90" r="9" /></g>
            <text className="pn-name" data-k={on('font')} x="212" y="104">하늘꽃집</text><g className="pn-inks" data-k={on('color')}><rect x="212" y="122" width="40" height="34" /><rect x="252" y="122" width="40" height="34" /><rect x="292" y="122" width="40" height="34" /></g>
            <text className="pn-tel" data-k={on('edge')} x="212" y={v.list.includes('edge') ? 212 : 188}>010-0000-2580</text>{now === 'edge' && <rect className="pn-ring" x="204" y="192" width="150" height="27" />}
          </>}
        </svg>
        {v.step !== 'unread' && <ul className="pn-key" aria-label="선 뜻"><li data-k="bleed">도련</li><li data-k="cut">자를 선</li><li data-k="safe">글자 둘 곳</li></ul>}
        {!thumb && now && <><Btn main={now === 'font'} onClick={() => answer('new')}>새 파일을 부탁할게요</Btn>{now !== 'font' && <Btn onClick={() => answer('asis')}>물어봤더니 이대로 좋대요</Btn>}</>}
        {!now && v.step !== 'unread' && v.list.length > 0 && <ul className="pn-said" aria-label="정한 것">{v.list.map((k) => <li key={k} data-k={v.said[k]}><b>{WORD[k][0]}</b><span>{v.said[k] === 'new' ? '새로 부탁' : '이대로'}</span></li>)}</ul>}
        {!thumb && v.step === 'list' && ask.length > 0 && <><Fail on={send.failed}>부탁을 보내지 못했어요. 고른 답은 그대로 있어요</Fail><Go send={send} demo={demo} label={`${ask.length}가지 부탁하기`} busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go({ step: 'sent' }))} /></>}
        {!thumb && (v.step === 'sent' || v.step === 'unread') && <Btn onClick={() => go({ step: 'check', at: 0, said: {}, list: issues })}>{v.step === 'sent' ? '새 파일이 왔어요. 처음부터 보기' : '다시 받은 파일 보기'}</Btn>}
        {!thumb && v.step === 'list' && v.list.length > 0 && <Btn onClick={() => go({ step: 'check', at: 0, said: {} })}>답 바꾸기</Btn>}
        {now && <Line icon="info">고칠 수 있는 것도 손님에게 물은 다음 고쳐요.</Line>}
        <Hush thumb={thumb}>{now ? `${say}. ${v.list.length - v.at}가지 남음` : ''}</Hush>
      </div>
    </States>
  );
}

/* ── 찍기 전에 확인받기 ── */

export type ProofLine = [name: string, text: string];
const LINES: ProofLine[] = [['가게 이름', '하늘꽃집'], ['전화', '010-0000-2580'], ['주소', '은행나무길 12'], ['여는 때', '아침 9시']];

/** 한 줄씩 손님과 읽는다. 하나라도 다르면 새 번호로 처음부터 다시 읽는다. */
export function ProofSign({ thumb = false, lines = LINES, who = '김하늘' }: P & { lines?: ProofLine[]; /** 확인하는 손님 */ who?: string } = {}) {
  type V = { lines: ProofLine[]; no: number; at: number; step: 'read' | 'fix' | 'all' | 'signed' | 'changed' | 'old'; text: string };
  const { v, go, demo, send, title } = useDesk<V>(() => ({ lines, no: 1, at: 0, step: 'read', text: '' }), (s) => (({ digits: { at: 1 }, wrong: { at: 1, step: 'fix' }, again: { no: 2 }, all: { step: 'all' }, failed: { step: 'all' }, signed: { step: 'signed' }, changed: { step: 'changed' }, old: { step: 'old', no: 2 } }) as Record<string, Partial<V>>)[s] ?? {});
  const [name, text] = v.lines[v.at] ?? lines[0], tel = /^[\d-]+$/.test(text), done = v.step === 'read' || v.step === 'fix' ? v.at : v.step === 'old' ? 0 : v.lines.length;
  const say = { read: tel ? '전화를 한 자씩 읽어요' : `${name}${/전화|주소|때/.test(name) ? '를' : '을'} 읽어요`, fix: '맞는 내용을 적어요', all: '모두 읽었어요', signed: `${v.no}번 시안대로 찍어요`, changed: '찍기를 멈췄어요', old: `${v.no - 1}번은 예전 시안이에요` }[v.step];
  const sub = { read: '손님과 함께 소리 내어 읽고 물어요', fix: `고치면 ${v.no + 1}번 시안이 돼요. 처음부터 다시 읽어요`, all: '화면과 종이는 색이 조금 다를 수 있다고 말해 줘요', signed: `${who} 님이 확인했어요. 하나라도 바뀌면 멈추고 다시 확인받아요`, changed: '바뀐 줄을 골라요. 새 번호로 처음부터 읽어요', old: `${v.no}번으로 찍어요. ${v.no - 1}번은 찍지 않아요` }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ digits: '전화 읽기', wrong: '다르다고 함', again: '고친 시안', all: '모두 읽음', signed: '확인받음', changed: '확인한 뒤 바뀜', old: '예전 시안' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`명함 500장, 시안 ${v.no}번${v.step === 'read' ? `, ${v.lines.length}줄 가운데 ${v.at + 1}번째` : ''}`} title={say} sub={sub} big={['read', 'changed', 'old'].includes(v.step)} />
        <Off demo={demo} text="읽고 고치는 것은 할 수 있어요. 확인은 이어진 다음 남겨요." />
        <dl className="pn-proof" data-k={v.step === 'changed' || v.step === 'old' ? 'stop' : undefined}>{v.lines.map(([n, t], i) => <div key={n} data-k={v.step === 'read' || v.step === 'fix' ? (i === v.at ? 'now' : i < done ? 'ok' : undefined) : v.step === 'all' || v.step === 'signed' ? 'ok' : undefined}><dt>{n}</dt><dd>{i === v.at && v.step === 'read' && /^[\d-]+$/.test(t) ? <span className="pn-digits" aria-label={t}>{t.split('-').map((g, k) => <i key={k} aria-hidden="true">{[...g].map((d, m) => <b key={m}>{d}</b>)}</i>)}</span> : t}</dd></div>)}</dl>
        {!thumb && v.step === 'read' && <div className="gy-two"><Btn main onClick={() => go(v.at + 1 < v.lines.length ? { at: v.at + 1 } : { step: 'all' })}>맞대요</Btn><Btn onClick={() => go({ step: 'fix', text: '' })}>다르대요</Btn></div>}
        {!thumb && v.step === 'fix' && <><Field label={`맞는 ${name}`} value={v.text} onChange={(t) => go({ text: t }, false)} hint={`지금은 ${text}`} /><Btn main off={!v.text.trim() || v.text.trim() === text} onClick={() => go({ lines: v.lines.map((l, i) => (i === v.at ? [l[0], v.text.trim()] : l)), no: v.no + 1, at: 0, step: 'read', text: '' })}>{`${v.no + 1}번 시안을 처음부터 읽기`}</Btn></>}
        {!thumb && v.step === 'all' && <><Fail on={send.failed}>확인을 남기지 못했어요. 남길 때까지 찍지 않아요</Fail><Go send={send} demo={demo} label={`${v.no}번 시안 확인 남기기`} busy="남기는 중" again="다시 남기기" onGo={() => send.go(() => go({ step: 'signed' }))} /><Btn onClick={() => go({ step: 'read', at: 0 })}>처음부터 다시 읽기</Btn></>}
        {!thumb && v.step === 'signed' && <Btn onClick={() => go({ step: 'changed' })}>바뀐 것이 있대요</Btn>}
        {!thumb && v.step === 'changed' && <div className="gy-two">{v.lines.map(([n], i) => <Btn key={n} onClick={() => go({ step: 'fix', at: i, text: '' })}>{n}</Btn>)}</div>}
        {!thumb && v.step === 'old' && <Btn main onClick={() => go({ step: 'read', at: 0 })}>{`${v.no}번 시안 보기`}</Btn>}
        <Hush thumb={thumb}>{v.step === 'read' ? `${name}, ${text}. ${v.lines.length - v.at}줄 남음` : `${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 종이에 앉히기 ── */

type Fit = { across: number; down: number; n: number; w: number; h: number };

/** 바로 앉힌 것과 돌려 앉힌 것을 견준다. 접는 것은 접는 선이 결을 따라가는 쪽만 고른다. */
export function SheetFit({ thumb = false, sheet = [450, 320], piece = [90, 50], bleed = 3, grip = 10, stock = 40, least = 2 }: P & { /** 큰 종이. 결은 긴 쪽을 따라간다 */ sheet?: [number, number]; /** 한 개. 접는 선은 긴 쪽과 나란하다 */ piece?: [number, number]; bleed?: number; /** 기계가 무는 곳(mm) */ grip?: number; /** 가진 장 */ stock?: number; /** 가장 적게 둘 버릴 장 */ least?: number } = {}) {
  type V = { fold: boolean; turn: boolean | null; want: number; spare: number; have: number; piece: [number, number]; out: boolean };
  const { v, go, demo, title } = useDesk<V>(() => ({ fold: false, turn: null, want: 500, spare: 3, have: stock, piece, out: false }), (s) => (({ straight: { turn: false }, fold: { fold: true }, many: { want: 1000 }, short: { have: 20 }, big: { piece: [470, 340] }, out: { out: true } }) as Record<string, Partial<V>>)[s] ?? {});
  const fit = (w: number, h: number): Fit => { const a = Math.floor(sheet[0] / w), d = Math.floor((sheet[1] - grip) / h); return { across: a, down: d, n: a * d, w, h }; };
  const [pw, ph] = v.piece.map((x) => x + bleed * 2), flat = fit(pw, ph), side = fit(ph, pw);
  const turned = !v.fold && (v.turn ?? side.n > flat.n), f = turned ? side : flat;
  const run = f.n ? Math.ceil(v.want / f.n) : 0, all = run + v.spare, lack = f.n ? Math.max(0, all - v.have) : 0;
  const say = !f.n ? '이 종이에는 안 들어가요' : v.out ? `${all}장을 꺼냈어요` : lack ? `종이가 ${lack}장 모자라요` : `종이 ${all}장을 꺼내요`;
  const sub = !f.n ? '더 큰 종이를 골라요. 억지로 줄이지 않아요' : v.out ? '남은 버릴 장은 다음에 맞출 때 써요' : lack ? '찍기 전에 더 가져와요. 버릴 장을 줄여 맞추지 않아요' : `한 장에 ${f.n}개씩 ${run}장, 맞추며 버릴 ${v.spare}장`;
  const mx = (sheet[0] - f.across * f.w) / 2, my = (sheet[1] - grip - f.down * f.h) / 2;
  return (
    <States demo={demo} thumb={thumb} more={{ straight: '바로 앉힘', fold: '접는 것', many: '천 개', short: '종이가 모자람', big: '안 들어감', out: '꺼냈음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${v.piece[0]}×${v.piece[1]}mm ${comma(v.want)}개, 가진 종이 ${v.have}장`} title={say} sub={sub} big={!f.n || lack > 0} />
        <Off demo={demo} text="셈은 이 기기에서 해요. 가진 장 수는 눈으로 한 번 세요." />
        <svg className="gy-pic pr-pic pn-sheet" viewBox={`-6 -6 ${sheet[0] + 12} ${sheet[1] + 12}`} role="img" aria-label={f.n ? `큰 종이 한 장에 가로 ${f.across}개, 세로 ${f.down}개` : '한 개가 큰 종이보다 큼'}>
          <rect className="pn-paper" x="0" y="0" width={sheet[0]} height={sheet[1]} />{[1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} className="pn-grain" d={`M0 ${(i * sheet[1]) / 8}H${sheet[0]}`} />)}<rect className="pn-grip" x="0" y={sheet[1] - grip} width={sheet[0]} height={grip} />
          {f.n ? Array.from({ length: f.n }, (_, i) => { const x = mx + (i % f.across) * f.w, y = my + Math.floor(i / f.across) * f.h; return <g key={i}><rect className="pn-piece" x={x + 2} y={y + 2} width={f.w - 4} height={f.h - 4} />{v.fold && <path className="pn-fold" d={`M${x + 6} ${y + f.h / 2}H${x + f.w - 6}`} />}</g>; }) : <rect className="gr-hole" x="14" y="14" width={sheet[0] - 28} height={sheet[1] - 28} />}
        </svg>
        <p className="dr-basis">가는 줄은 종이 결, 아래 진한 곳은 기계가 무는 자리예요.</p>
        {f.n > 0 && !thumb && !v.out && <>
          <Check on={v.fold} onFlip={() => go({ fold: !v.fold, turn: null }, false)} title="접는 것이에요" note={v.fold ? `접는 선이 결을 따라가게 ${flat.n}개만 앉혀요` : '접으면 결을 따라 앉혀요'} />
          <fieldset className="fa-set"><legend>앉히는 방향</legend><div className="ai-ways">{([[false, `바로 ${flat.n}개`], [true, `돌려서 ${side.n}개`]] as const).map(([t, w]) => <button key={w} type="button" className="ai-chip" aria-pressed={turned === t} disabled={v.fold && t} onClick={() => go({ turn: t }, false)}>{w}</button>)}</div></fieldset>
          <Count name="찍을 수" n={v.want} min={100} max={2000} step={100} unit="개" thumb={thumb} onSet={(want) => go({ want }, false)} />
          <Count name="버릴 장" n={v.spare} min={least} max={30} unit="장" thumb={thumb} onSet={(spare) => go({ spare }, false)} />
          {lack > 0 ? <Btn main onClick={() => go({ have: v.have + 10 })}>10장 더 가져왔어요</Btn> : <Btn main onClick={() => go({ out: true })}>{`${all}장 꺼냈어요`}</Btn>}
        </>}
        {!thumb && (!f.n || v.out) && <Btn onClick={() => go({ out: false, piece })}>{v.out ? '다시 셈하기' : '더 큰 종이를 골랐어요'}</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 색 견주기 ── */

type Run = { to: number; k: 'ok' | 'aside' };
const INK = ['파랑', '빨강', '노랑', '검정'], DRIFT = ['진해요', '흐려요', '잘 모르겠어요'];

/** 늘 손님이 좋다고 한 장과 견준다. 다르거나 모르면 멈추고, 같았던 장 다음부터 따로 둔다. */
export function ColorHold({ thumb = false, total = 1000, every = 200 }: P & { total?: number; /** 한 장을 뽑는 간격 */ every?: number } = {}) {
  type V = { runs: Run[]; at: number; step: 'run' | 'look' | 'stop' | 'again' | 'done' | 'none'; light: boolean; ink: string[]; how: string[] };
  const base: Run[] = [{ to: every, k: 'ok' }, { to: every * 2, k: 'ok' }], next = every * 3;
  const { v, go, demo, title } = useDesk<V>(() => ({ runs: base, at: every * 2.6, step: 'run', light: false, ink: [], how: [] }), (s) => (({ pull: { at: next, step: 'look' }, light: { at: next, step: 'look', light: true }, darker: { at: next, step: 'stop', ink: ['파랑'], how: ['진해요'] }, unsure: { at: next, step: 'stop', how: ['잘 모르겠어요'] }, again: { at: next, step: 'again' }, aside: { runs: [...base, { to: next, k: 'aside' }], at: next }, done: { runs: [1, 2, 3, 4, 5].map((i) => ({ to: i * every, k: 'ok' })), at: total, step: 'done' }, none: { runs: [], at: 0, step: 'none' } }) as Record<string, Partial<V>>)[s] ?? {});
  const last = v.runs[v.runs.length - 1]?.to ?? 0, out = v.runs.reduce((a, r, i) => a + (r.k === 'aside' ? r.to - (v.runs[i - 1]?.to ?? 0) : 0), 0), end = total + out;
  const due = Math.min(end, last + every), n = (x: number) => comma(x);
  const say = { run: `${n(due)}장째에 한 장을 뽑아요`, look: '좋다고 한 장과 같나요?', stop: '기계를 멈춰요', again: '맞춘 다음 한 장을 견줘요', done: `좋은 것 ${n(total)}장을 찍었어요`, none: '견줄 장이 없어요' }[v.step];
  const sub = { run: `${n(Math.max(0, due - v.at))}장 남았어요`, look: v.light ? '바로 앞에 뽑은 장이 아니라, 손님이 좋다고 한 장이에요' : '먼저 같은 불빛 아래 나란히 둬요', stop: `${n(last + 1)}장부터 ${n(v.at)}장까지 따로 둬요. 좋은 장과 섞지 않아요`, again: '같아야 이어서 찍어요', done: out ? `따로 둔 ${n(out)}장은 빼고 셌어요` : '따로 둔 장은 없어요', none: '손님이 좋다고 한 장을 받은 다음 찍어요' }[v.step];
  const same = () => { const runs: Run[] = v.step === 'again' ? [...v.runs, { to: v.at, k: 'aside' }] : [...v.runs, { to: v.at, k: 'ok' }]; const o = v.step === 'again' ? out + v.at - last : out; go({ runs, light: false, ink: [], how: [], step: v.at >= total + o ? 'done' : 'run' }); };
  const pairs = v.step === 'look' || v.step === 'again' || v.step === 'stop', odd = v.step === 'stop';
  return (
    <States demo={demo} thumb={thumb} more={{ pull: '한 장 뽑음', light: '나란히 둠', darker: '진해짐', unsure: '모르겠음', again: '맞춘 다음', aside: '따로 두고 이어 찍음', done: '다 찍음', none: '견줄 장이 없음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`찍은 수 ${n(v.at)}장${out ? `, 따로 둔 ${n(out)}장` : ''}`} title={say} sub={sub} big={['stop', 'none'].includes(v.step)} />
        <Off demo={demo} text="견준 것은 이 기기에 남겨요. 이어지면 보내요." />
        <div className="pn-run" role="img" aria-label={`${n(end)}장 가운데 ${n(v.at)}장. 견준 곳 ${v.runs.length}번`}>
          {v.runs.map((r, i) => { const from = v.runs[i - 1]?.to ?? 0; return <i key={r.to} data-k={r.k} style={{ width: `${((r.to - from) / end) * 100}%` }}>{r.k === 'aside' ? '따로' : '같음'}</i>; })}
          {v.at > last && <i data-k={odd ? 'odd' : 'run'} style={{ width: `${((v.at - last) / end) * 100}%` }}>{odd ? '따로' : ''}</i>}
          {v.step === 'run' && <em style={{ left: `${(due / end) * 100}%` }}>뽑기</em>}
        </div>
        {pairs && <div className="pn-pair" role="img" aria-label={`왼쪽 좋다고 한 장, 오른쪽 ${v.step === 'again' ? '맞춘 다음 뽑은 장' : `${n(v.at)}번째 장`}`}>{[0, 1].map((i) => <figure key={i} data-k={i && odd ? (v.how.includes(DRIFT[2]) ? 'unsure' : 'odd') : undefined}><span /><figcaption>{i ? (v.step === 'again' ? '맞춘 다음' : `${n(v.at)}번째`) : '좋다고 한 장'}</figcaption></figure>)}</div>}
        {!thumb && v.step === 'run' && <Btn main onClick={() => go({ at: due, step: 'look', light: false })}>{`${n(due)}장째를 뽑았어요`}</Btn>}
        {!thumb && (v.step === 'look' || v.step === 'again') && <><Check on={v.light} onFlip={() => go({ light: !v.light }, false)} title="같은 불빛 아래 나란히 뒀어요" /><Btn main off={!v.light} onClick={same}>같아요</Btn><div className="gy-two"><Btn off={!v.light} onClick={() => go({ step: 'stop', ink: [], how: [] })}>달라요</Btn><Btn off={!v.light} onClick={() => go({ step: 'stop', ink: [], how: [DRIFT[2]] })}>모르겠어요</Btn></div></>}
        {!thumb && v.step === 'stop' && <><Chips legend="어느 색인가요?" all={INK} on={v.ink} onPick={(x) => go({ ink: flip(v.ink, x) }, false)} /><Chips legend="어떻게 달라졌나요?" all={DRIFT} on={v.how} onPick={(x) => go({ how: [x] }, false)} /><Btn main off={!v.how.length} onClick={() => go({ step: 'again', light: false })}>따로 두고 색을 맞췄어요</Btn></>}
        {!thumb && (v.step === 'done' || v.step === 'none') && <Btn main={v.step === 'none'} onClick={() => go({ runs: [], at: 0, step: 'run' })}>{v.step === 'none' ? '좋다고 한 장을 받았어요' : '다음 일 찍기'}</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 접는 선 잡기 ── */

/** 결, 두께, 색을 보고 먼저 누를지 정한다. 모두 접기 전에 한 장을 접어 본다. */
export function FoldLine({ thumb = false, weight = 150, thick = 170 }: P & { /** 종이 두께(g) */ weight?: number; /** 이 두께부터 먼저 누른다 */ thick?: number } = {}) {
  type V = { step: 'tear' | 'see' | 'test' | 'stop' | 'go'; grain: 'with' | 'against' | 'unsure' | ''; g: number; ink: boolean; broke: boolean };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'tear', grain: '', g: weight, ink: false, broke: false }), (s) => (({ with: { step: 'see', grain: 'with' }, against: { step: 'see', grain: 'against' }, unsure: { step: 'see', grain: 'unsure' }, heavy: { step: 'see', grain: 'with', g: 250 }, ink: { step: 'see', grain: 'with', ink: true }, test: { step: 'test', grain: 'against' }, broke: { step: 'see', grain: 'with', broke: true }, stop: { step: 'stop', grain: 'against' }, go: { step: 'go', grain: 'against' } }) as Record<string, Partial<V>>)[s] ?? {});
  const why = [v.grain === 'against' && '접는 선이 결을 가로질러요', v.grain === 'unsure' && '결을 몰라 가로지르는 것으로 봐요', v.g >= thick && `${v.g}g이라 두꺼워요`, v.ink && '접는 선 위의 색이 진해요', v.broke && '그냥 접으니 터졌어요'].filter(Boolean) as string[], score = why.length > 0;
  const say = { tear: '접을 쪽으로 한 장을 찢어 봐요', see: score ? '먼저 눌러 자국을 내요' : '누르지 않고 접어 봐요', test: '한 장을 접었어요. 터졌나요?', stop: '더 접지 않아요', go: '이대로 모두 접어요' }[v.step];
  const sub = { tear: '곧게 찢어지면 결을 따라가는 쪽이에요', see: score ? '볼록 나온 쪽이 안으로 가게 접어요' : '접는 선이 결과 나란하고 얇아요', test: '접은 곳을 펴서 흰 금이 보이는지 봐요', stop: v.grain === 'with' ? '눌러도 터져요. 종이를 바꿀지 손님에게 물어요' : '눌러도 터져요. 결을 따라 다시 앉히거나 종이를 바꿀지 손님에게 물어요', go: score ? '모두 눌러 자국을 낸 다음 접어요' : '접다가 터지면 멈추고 다시 봐요' }[v.step];
  const known = v.grain === 'with' || v.grain === 'against', wavy = v.step === 'tear' || v.grain === 'unsure';
  return (
    <States demo={demo} thumb={thumb} more={{ with: '결을 따라감', against: '결을 가로지름', unsure: '모르겠음', heavy: '두꺼움', ink: '색이 진함', test: '한 장 접어 봄', broke: '그냥 접어 터짐', stop: '눌러도 터짐', go: '모두 접기' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`초대장, ${v.g}g 종이`} title={say} sub={sub} big={v.step === 'stop' || v.step === 'test'} />
        <Off demo={demo} text="차례는 그대로 할 수 있어요." />
        <svg className="gy-pic pr-pic pn-pic" viewBox="0 0 420 190" role="img" aria-label={`접을 종이. ${known ? (v.grain === 'with' ? '접는 선과 결이 나란함' : '접는 선이 결을 가로지름') : '결을 아직 모름'}`}>
          <rect className="pn-paper" x="60" y="16" width="300" height="158" />
          {!wavy && (v.grain === 'with' ? [90, 120, 150, 180, 240, 270, 300, 330].map((x) => <path key={x} className="pn-grain is-strong" d={`M${x} 18V172`} />) : [36, 56, 76, 96, 116, 136, 156].map((y) => <path key={y} className="pn-grain is-strong" d={`M62 ${y}H358`} />))}
          {v.ink && <rect className="pn-dark" x="180" y="18" width="60" height="154" />}
          {v.step === 'tear' ? <><path className="dr-line is-thin" d="M210 16V74" /><path className="pn-tear" d="M210 74L204 92L214 110L206 128L212 146" /></> : <><path className={score ? 'pn-score' : 'pn-crease'} d="M210 6V184" />{(v.step === 'stop' || v.broke) && <path className="dr-block" d="M196 60L224 84M224 60L196 84M196 108L224 132M224 108L196 132" />}</>}
          {wavy && <text className="pn-big" x="118" y="118" textAnchor="middle">?</text>}
        </svg>
        {v.step !== 'tear' && why.length > 0 && <ul className="pn-why" aria-label="누르는 까닭">{why.map((w) => <li key={w}>{w}</li>)}</ul>}
        {!thumb && v.step === 'tear' && <><div className="gy-two"><Btn onClick={() => go({ grain: 'with', step: 'see' })}>곧게 찢어졌어요</Btn><Btn onClick={() => go({ grain: 'against', step: 'see' })}>삐뚤게 찢어졌어요</Btn></div><Btn onClick={() => go({ grain: 'unsure', step: 'see' })}>모르겠어요</Btn></>}
        {!thumb && v.step === 'see' && <><Count name="종이 두께" n={v.g} min={80} max={400} step={10} unit="g" thumb={thumb} onSet={(g) => go({ g }, false)} /><Check on={v.ink} onFlip={() => go({ ink: !v.ink }, false)} title="접는 선 위에 진한 색이 있어요" /><Btn main onClick={() => go({ step: 'test' })}>{score ? '누르고 한 장 접어 봤어요' : '한 장 접어 봤어요'}</Btn></>}
        {!thumb && v.step === 'test' && <div className="gy-two"><Btn onClick={() => go({ step: 'go' })}>안 터졌어요</Btn><Btn onClick={() => go(score ? { step: 'stop' } : { step: 'see', broke: true })}>터졌어요</Btn></div>}
        {!thumb && v.step === 'stop' && <>{v.grain !== 'with' && <Btn main onClick={() => go({ grain: 'with', step: 'see', broke: false })}>결을 따라 다시 앉혔어요</Btn>}<Btn main={v.grain === 'with'} onClick={() => go({ grain: '', step: 'tear', broke: false, g: weight })}>종이를 바꿨어요</Btn><Line icon="info">터진 곳을 색으로 칠해 가리지 않아요.</Line></>}
        {!thumb && v.step === 'go' && <><Btn onClick={() => go(score ? { step: 'stop' } : { step: 'see', broke: true })}>접다가 터졌어요</Btn><Btn onClick={() => go({ step: 'tear', grain: '', ink: false, broke: false, g: weight })}>다른 종이 보기</Btn></>}
        <Hush thumb={thumb}>{`${say}. ${[...(v.step === 'see' ? why : []), sub].join('. ')}`}</Hush>
      </div>
    </States>
  );
}

/* ── 재단기 쓰기 전에 ── */

export type GuardTest = { name: string; todo: string; must: string; ok: string; no: string };
const GUARD: GuardTest[] = [
  { name: '왼쪽', todo: '빛 막이 왼쪽을 시험 막대로 가려요', must: '칼이 멈춰야 해요', ok: '멈췄어요', no: '안 멈췄어요' },
  { name: '가운데', todo: '빛 막이 가운데를 시험 막대로 가려요', must: '칼이 멈춰야 해요', ok: '멈췄어요', no: '안 멈췄어요' },
  { name: '오른쪽', todo: '빛 막이 오른쪽을 시험 막대로 가려요', must: '칼이 멈춰야 해요', ok: '멈췄어요', no: '안 멈췄어요' },
  { name: '한 손', todo: '단추를 한 손으로만 눌러요', must: '칼이 안 움직여야 해요', ok: '안 움직였어요', no: '움직였어요' },
  { name: '손 떼기', todo: '두 손으로 누르다 한 손을 떼요', must: '칼이 멈춰야 해요', ok: '멈췄어요', no: '안 멈췄어요' },
];

/** 멈추는지 하나씩 해 본다. 안 멈추거나 모르면 바로 전원을 끄고 잠근다. */
export function CutterGuard({ thumb = false, tests = GUARD, fixer = '정비 기사' }: P & { tests?: GuardTest[]; /** 고칠 사람 */ fixer?: string } = {}) {
  type V = { i: number; step: 'test' | 'pass' | 'lock' | 'moved' | 'stuck' | 'blade' | 'called' };
  const { v, go, demo, send, title } = useDesk<V>(() => ({ i: 0, step: 'test' }), (s) => (({ middle: { i: 1 }, onehand: { i: 3 }, letgo: { i: 4 }, pass: { i: 5, step: 'pass' }, lock: { i: 1, step: 'lock' }, moved: { i: 5, step: 'moved' }, stuck: { i: 5, step: 'stuck' }, blade: { i: 5, step: 'blade' }, failed: { i: 1, step: 'lock' }, called: { i: 1, step: 'called' } }) as Record<string, Partial<V>>)[s] ?? {});
  const t = tests[v.i], first = { i: 0, step: 'test' as const }, off = v.step !== 'test' && v.step !== 'pass';
  const say = { test: t?.todo ?? '', pass: `${tests.length}가지를 모두 해 봤어요`, lock: '전원을 끄고 잠가요', moved: '손을 빼고 물러나요', stuck: '전원부터 꺼요', blade: '칼은 맡은 사람만 바꿔요', called: '고칠 사람을 불렀어요' }[v.step];
  const sub = { test: `${t?.must}. ${v.i < 3 ? '손을 넣어 시험하지 않아요' : '다른 사람은 떨어져 있어요'}`, pass: '자르는 동안 두 손은 단추 위에 둬요', lock: "‘쓰지 마세요’ 꼬리표를 달아요. 고칠 때까지 아무도 안 써요", moved: '저절로 움직였어요. 전원을 끄고 잠가요. 다시 켜 보지 않아요', stuck: '칼이 멈춘 다음 막대로 밀어요. 손으로 빼지 않아요', blade: '전원을 잠그고 칼집에 넣어 옮겨요. 종이 위에 올려 두지 않아요', called: '잠근 채로 둬요. 고친 다음 처음부터 다시 봐요' }[v.step];
  const lit = (k: number) => (v.step === 'test' ? (v.i === k ? 'now' : v.i > k ? 'ok' : undefined) : v.step === 'pass' ? 'ok' : undefined);
  return (
    <States demo={demo} thumb={thumb} more={{ middle: '가운데', onehand: '한 손', letgo: '손 떼기', pass: '모두 해 봄', lock: '안 멈춤', moved: '저절로 움직임', stuck: '종이가 낌', blade: '칼 바꾸기', called: '불렀음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.step === 'test' ? `오늘 처음 쓰기 전, ${tests.length}가지 가운데 ${v.i + 1}번째` : off ? '재단기를 쓰지 않아요' : '재단기'} title={say} sub={sub} big={v.step !== 'pass' && v.step !== 'called'} />
        <Off demo={demo} text="시험과 잠그기는 그대로 해요. 부르는 것은 전화로 해요." />
        <svg className="gy-pic pr-pic pn-pic" viewBox="0 0 420 220" role="img" aria-label={off ? '전원을 끄고 잠근 재단기' : `재단기 앞모습${t && v.step === 'test' ? `, ${t.name} 자리에 표시` : ''}`}>
          <path className="dr-part" d="M40 10H380V50H40Z" /><path className="pn-blade" data-off={off ? '' : undefined} d="M76 50H344V68L76 82Z" />
          <path className="dr-floor" d="M20 160H400M40 50V160M380 50V160" />
          {[0, 1, 2].map((k) => <g key={k} className="pn-beam" data-k={off ? 'off' : lit(k)}><path d={`M${52 + k * 108} 104H${152 + k * 108}M${52 + k * 108} 122H${152 + k * 108}M${52 + k * 108} 140H${152 + k * 108}`} />{lit(k) === 'now' && <rect x={94 + k * 108} y="92" width="16" height="66" rx="8" />}</g>)}
          {[110, 310].map((x, i) => <circle key={x} className="pn-push" data-k={off ? 'off' : v.step === 'test' && ((v.i === 3 && i === 0) || v.i === 4) ? (v.i === 4 && i === 1 ? 'let' : 'now') : undefined} cx={x} cy="190" r="19" />)}
          {off && <g className="pn-lock"><path d="M196 108V96A14 14 0 0 1 224 96V108" /><rect x="184" y="108" width="52" height="42" rx="6" /></g>}
        </svg>
        {!off && <ol className="dr-parts pn-five" aria-label="해 본 것">{tests.map((x, i) => <li key={x.name} data-done={i < v.i ? '' : undefined} aria-current={v.step === 'test' && i === v.i ? 'step' : undefined}>{x.name}{i < v.i && <span className="wc-visually-hidden">, 해 봄</span>}</li>)}</ol>}
        {!thumb && v.step === 'test' && <><Btn main onClick={() => go(v.i + 1 < tests.length ? { i: v.i + 1 } : { i: v.i + 1, step: 'pass' })}>{t.ok}</Btn><div className="gy-two"><Btn onClick={() => go({ step: 'lock' })}>{t.no}</Btn><Btn onClick={() => go({ step: 'lock' })}>모르겠어요</Btn></div></>}
        {!thumb && v.step === 'pass' && <><button className="wc-btn is-danger tw-start dr-halt" onClick={() => go({ step: 'moved' })}>저절로 움직였어요</button><div className="gy-two"><Btn onClick={() => go({ step: 'stuck' })}>종이가 끼었어요</Btn><Btn onClick={() => go({ step: 'blade' })}>칼을 바꿔요</Btn></div></>}
        {!thumb && (v.step === 'lock' || v.step === 'moved') && <><Fail on={send.failed}>부르지 못했어요. 잠근 채로 두고 전화해요</Fail><Go send={send} demo={demo} label={`잠갔어요. ${fixer} 부르기`} busy="부르는 중" again="다시 부르기" onGo={() => send.go(() => go({ step: 'called' }))} /></>}
        {!thumb && v.step === 'stuck' && <Btn main onClick={() => go(first)}>밀어 냈어요. 처음부터 다시 보기</Btn>}
        {!thumb && v.step === 'blade' && <><Btn main onClick={() => go(first)}>바꿨어요. 처음부터 다시 보기</Btn><Btn onClick={() => go({ step: 'pass' })}>맡은 사람이 없어 안 바꿔요</Btn></>}
        {!thumb && v.step === 'called' && <Btn onClick={() => go(first)}>고쳤대요. 처음부터 다시 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 세척제 쓰기 ── */

const BEFORE = ['환풍기를 켜고 창문을 열었어요', '둘레에 불씨가 없어요', '장갑을 꼈어요', '통에 이름이 있어요'], AFTER = ['걸레를 쇠통에 넣고 뚜껑을 닫았어요', '세척제 통을 닫았어요', '장갑을 벗고 비누로 손을 씻었어요'];

/** 바람부터 본다. 어지러우면 묻지 않고 밖으로 나가게 한다. */
export function WashAir({ thumb = false, before = BEFORE, after = AFTER, emergency = '119' }: P & { before?: string[]; after?: string[]; emergency?: string } = {}) {
  type V = { step: 'before' | 'nolabel' | 'wash' | 'spill' | 'dizzy' | 'outside' | 'better' | 'call' | 'rest' | 'after' | 'done'; on: string[]; fell: boolean };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'before', on: [], fell: false }), (s) => (({ nolabel: { step: 'nolabel' }, ready: { on: before }, wash: { step: 'wash' }, spill: { step: 'spill' }, dizzy: { step: 'dizzy' }, outside: { step: 'outside' }, call: { step: 'call' }, fell: { step: 'call', fell: true }, after: { step: 'after', on: [after[1]] }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const list = v.step === 'after' ? after : before, left = list.filter((x) => !v.on.includes(x)).length;
  const say = { before: left ? `쓰기 전에 ${left}가지를 봐요` : '이제 닦아요', nolabel: '이름 없는 통은 쓰지 않아요', wash: '어지러우면 바로 눌러요', spill: '불씨를 치우고 바람부터 통하게 해요', dizzy: '두고 밖으로 나가요', outside: '밖에서 숨이 편해졌나요?', better: '바람을 바꾸고 둘이 들어가요', call: `${emergency}에 전화해요`, rest: '오늘은 이 방에서 닦지 않아요', after: left ? `치울 것이 ${left}가지예요` : '다 치웠어요', done: '다 치웠어요' }[v.step];
  const sub = { before: left ? '모두 봐야 시작할 수 있어요' : '한 번에 조금씩 묻히고 통은 바로 닫아요', nolabel: '냄새를 맡아 맞히지 않아요. 따로 두고 책임자에게 말해요', wash: '냄새가 익숙해져도 바람은 끄지 않아요', spill: '사람을 내보내고, 장갑을 낀 채 걸레로 닦아 쇠통에 넣어요', dizzy: '닦던 것은 그대로 둬요. 통을 닫으러 돌아가지 않아요', outside: '앉아서 쉬어요. 혼자 두지 않아요', better: '창문을 열어 두고 기다려요. 다 나아도 오늘은 다른 사람이 닦아요', call: v.fell ? '혼자 들어가 끌어내지 않아요. 문과 창문을 열고 기다려요' : '무엇을 썼는지 통의 이름을 말해요', rest: '책임자에게 말하고 바람 나가는 곳을 다시 봐요', after: '걸레를 밖에 두면 저절로 뜨거워질 수 있어요', done: '세척제로 손을 닦지 않아요' }[v.step];
  const out = ['dizzy', 'outside', 'better', 'call', 'rest'].includes(v.step), fan = v.step === 'before' ? v.on.includes(before[0]) : v.step !== 'nolabel';
  return (
    <States demo={demo} thumb={thumb} more={{ nolabel: '이름 없는 통', ready: '모두 봄', wash: '닦는 중', spill: '엎지름', dizzy: '어지러움', outside: '밖에 나옴', call: '안 나아짐', fell: '누가 쓰러짐', after: '치우기', done: '다 치움' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="인쇄기 세척제" title={say} sub={sub} big={['dizzy', 'call', 'spill', 'nolabel', 'outside'].includes(v.step)} />
        <Off demo={demo} text="차례는 그대로 할 수 있어요. 전화도 돼요." />
        <svg className="gy-pic pr-pic pn-pic" viewBox="0 0 420 190" role="img" aria-label={out ? '사람이 문밖에 나와 있는 방' : `세척제를 쓰는 방, 바람 ${fan ? '나감' : '안 나감'}`}>
          <path className="dr-floor" d="M20 172H290M20 14V172M20 14H290M290 14V74" /><path className="pn-door" data-on={out ? '' : undefined} d="M290 74V172" />
          <g className="pn-fan" data-on={fan ? '' : undefined}><circle cx="66" cy="50" r="22" /><path d="M66 34V66M50 50H82" /></g>{fan && <path className="dr-arrow" d="M216 50H112M126 38L112 50L126 62" />}
          <path className="dr-part" d="M150 116H248V172H150Z" /><circle className="dr-part" cx="174" cy="106" r="15" /><circle className="dr-part" cx="222" cy="106" r="15" />
          <path className="pn-can" data-k={v.step === 'nolabel' ? 'bad' : undefined} d="M46 128H86V172H46ZM56 128V116H76V128" /><text className="dr-word" x="66" y="157" textAnchor="middle">{v.step === 'nolabel' ? '?' : '이름'}</text>
          <path className="pn-bin" data-shut={v.step === 'done' || (v.step === 'after' && v.on.includes(after[0])) ? '' : undefined} d="M100 138H138V172H100Z" /><path className="dr-line is-thin" d={v.step === 'done' || (v.step === 'after' && v.on.includes(after[0])) ? 'M96 134H142' : 'M98 128L126 106'} />
          {v.step === 'spill' && <ellipse className="pn-wet" cx="80" cy="176" rx="52" ry="9" />}
          <g className="pn-man" transform={v.fell ? 'translate(176 146) rotate(90 0 0) translate(0 -20)' : `translate(${out ? 352 : 269} 96)`}><circle cx="0" cy="0" r="12" /><path d="M0 14V48M-14 26H14M0 48L-11 74M0 48L11 74" /></g>{out && !v.fell && <path className="dr-arrow" d="M300 122H326M316 112L326 122L316 132" />}
        </svg>
        {!thumb && v.step === 'wash' && <><button className="wc-btn is-danger tw-start dr-halt" onClick={() => go({ step: 'dizzy' })}>어지러워요</button><div className="gy-two"><Btn onClick={() => go({ step: 'spill' })}>엎질렀어요</Btn><Btn onClick={() => go({ step: 'call', fell: true })}>누가 쓰러졌어요</Btn></div><Btn onClick={() => go({ step: 'after', on: [] })}>다 닦았어요</Btn></>}
        {!thumb && (v.step === 'before' || v.step === 'after') && <><div role="group" aria-label={v.step === 'before' ? '쓰기 전에 볼 것' : '치울 것'}>{list.map((x) => <Check key={x} on={v.on.includes(x)} onFlip={() => go({ on: flip(v.on, x) }, false)} title={x} />)}</div>{v.step === 'before' && <Btn onClick={() => go({ step: 'nolabel', on: [] })}>통에 이름이 없어요</Btn>}<Btn main off={left > 0} onClick={() => go(v.step === 'before' ? { step: 'wash', on: [] } : { step: 'done', on: [] })}>{v.step === 'before' ? '닦기 시작' : '마쳤어요'}</Btn></>}
        {!thumb && v.step === 'nolabel' && <Btn main onClick={() => go({ step: 'before' })}>이름 있는 통을 가져왔어요</Btn>}
        {!thumb && v.step === 'spill' && <Btn main onClick={() => go({ step: 'wash' })}>닦아서 쇠통에 넣었어요</Btn>}
        {!thumb && v.step === 'dizzy' && <Btn main onClick={() => go({ step: 'outside' })}>밖에 나왔어요</Btn>}
        {!thumb && v.step === 'outside' && <div className="gy-two"><Btn onClick={() => go({ step: 'better' })}>편해졌어요</Btn><Btn onClick={() => go({ step: 'call' })}>아니요, 모르겠어요</Btn></div>}
        {v.step === 'call' && <><Call no={emergency} thumb={thumb} />{!thumb && <Btn onClick={() => go({ step: 'rest', fell: false })}>구급대가 왔어요</Btn>}</>}
        {!thumb && ['better', 'rest', 'done'].includes(v.step) && <Btn onClick={() => go({ step: 'before', on: [] })}>쓰기 전부터 다시 보기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 수 세어 내주기 ── */

/** 상자를 하나씩 세고, 모자라면 손님에게 먼저 말한다. */
export function BoxCount({ thumb = false, order = 500, per = 100, no = 2, code = '0482' }: P & { order?: number; /** 한 상자에 넣는 수 */ per?: number; /** 확인받은 시안 번호 */ no?: number; /** 주문 번호 끝자리 */ code?: string } = {}) {
  type V = { box: number[]; seen: number; step: 'count' | 'sum' | 'more' | 'same' | 'wrong' | 'ready' | 'given'; less: boolean; typed: string; bad: boolean };
  const full = Array.from({ length: Math.ceil(order / per) }, (_, i) => Math.min(per, order - i * per)), all = { seen: full.length }, few = [...full.slice(0, -1), full[full.length - 1] - 8];
  const { v, go, demo, send, title } = useDesk<V>(() => ({ box: full, seen: 2, step: 'count', less: false, typed: '', bad: false }), (s) => (({ all: { ...all, step: 'sum' }, short: { ...all, box: few, step: 'sum' }, over: { ...all, box: [...full.slice(0, -1), full[full.length - 1] + 6], step: 'sum' }, more: { ...all, box: few, step: 'more' }, less: { ...all, box: few, step: 'same', less: true }, same: { ...all, step: 'same' }, wrong: { ...all, step: 'wrong' }, ready: { ...all, step: 'ready' }, failed: { ...all, step: 'ready', typed: code }, given: { ...all, step: 'given' } }) as Record<string, Partial<V>>)[s] ?? {});
  const sum = v.box.slice(0, v.seen).reduce((a, b) => a + b, 0), gap = sum - order, left = v.box.length - v.seen;
  const say = { count: `${v.seen + 1}번 상자를 세요`, sum: gap < 0 ? `${-gap}개가 모자라요` : gap ? `${gap}개가 더 있어요` : `${comma(sum)}개, 주문과 같아요`, more: `${-gap}개를 더 찍어요`, same: '겉에 붙인 한 장이 시안과 같나요?', wrong: '건네지 않아요', ready: '주문 번호 끝자리를 물어요', given: `${comma(sum)}개를 건넸어요` }[v.step];
  const sub = { count: `안 센 상자가 ${left}개예요. 다 세야 맞는지 알아요`, sum: gap < 0 ? '손님에게 먼저 말하고 어떻게 할지 물어요' : gap ? '남은 것도 드려요. 값은 더 받지 않아요' : '다음은 안에 든 것을 봐요', more: '손님에게 언제 되는지 말했어요', same: `확인받은 ${no}번 시안과 견줘요`, wrong: '상자를 따로 두고 안에 든 것을 다시 봐요', ready: '이름을 크게 부르지 않아요', given: v.less ? `받은 ${comma(sum)}개만큼만 값을 받았어요` : gap > 0 ? '더 넣은 것은 값을 받지 않았어요' : '상자를 들 때 도와줘요' }[v.step];
  return (
    <States demo={demo} thumb={thumb} more={{ all: '다 셈', short: '모자람', over: '남음', more: '더 찍는 중', less: '받은 만큼만', same: '시안과 견줌', wrong: '시안과 다름', ready: '건네기 전', given: '건넸음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={`하늘꽃집 명함 ${comma(order)}개, 센 것 ${comma(sum)}개`} title={say} sub={sub} big={(v.step === 'sum' && gap < 0) || v.step === 'wrong'} />
        <Off demo={demo} text="세는 것은 할 수 있어요. 건넨 것은 이어지면 보내요." />
        <ol className="pn-boxes" aria-label="상자">{v.box.map((n, i) => { const k = v.step === 'count' && i === v.seen ? 'now' : i >= v.seen ? undefined : n < full[i] ? 'low' : n > full[i] ? 'over' : 'ok'; return <li key={i} data-k={k}><small>{i + 1}번</small><span><i style={{ height: i < v.seen ? `${Math.min(100, (n / full[i]) * 100)}%` : 0 }} /></span><b>{i < v.seen ? n : '안 셈'}</b></li>; })}</ol>
        {!thumb && v.step === 'count' && <><Count name={`${v.seen + 1}번 상자에 든 수`} n={v.box[v.seen]} max={per + 20} unit="개" thumb={thumb} onSet={(n) => go({ box: v.box.map((x, i) => (i === v.seen ? n : x)) }, false)} /><Btn main onClick={() => go({ seen: v.seen + 1, step: left > 1 ? 'count' : 'sum' })}>{`${v.seen + 1}번 상자를 세었어요`}</Btn></>}
        {!thumb && v.step === 'sum' && (gap < 0 ? <><Btn main onClick={() => go({ step: 'more' })}>{`${-gap}개 더 찍기`}</Btn><Btn onClick={() => go({ step: 'same', less: true })}>{`${comma(sum)}개만큼만 값 받기`}</Btn></> : <Btn main onClick={() => go({ step: 'same' })}>안에 든 것 보기</Btn>)}
        {!thumb && v.step === 'more' && <Btn main onClick={() => go({ box: v.box.map((x, i) => (i === v.box.length - 1 ? x - gap : x)), seen: v.box.length - 1, step: 'count' })}>넣었어요. 마지막 상자 다시 세기</Btn>}
        {!thumb && v.step === 'same' && <div className="gy-two"><Btn main onClick={() => go({ step: 'ready' })}>같아요</Btn><Btn onClick={() => go({ step: 'wrong' })}>달라요</Btn></div>}
        {!thumb && v.step === 'ready' && <><Field label="손님이 말한 네 자리" value={v.typed} short onChange={(t) => go({ typed: t.replace(/\D/g, '').slice(0, 4), bad: false }, false)} err={v.bad && '번호가 달라요. 주문서를 함께 봐요'} /><Fail on={send.failed}>건넨 것을 적지 못했어요. 다시 눌러 주세요</Fail><Go send={send} demo={keep(demo)} label="건네기" busy="적는 중" again="다시 적기" off={v.typed.length < 4} onGo={() => (v.typed === code ? send.go(() => go({ step: 'given' })) : go({ bad: true }, false))} /></>}
        {!thumb && (v.step === 'wrong' || v.step === 'given') && <Btn onClick={() => go({ box: full, seen: 0, step: 'count', less: false, typed: '' })}>{v.step === 'wrong' ? '바로 담았어요. 처음부터 세기' : '다음 주문 세기'}</Btn>}
        <Hush thumb={thumb}>{`${say}. 센 상자 ${v.seen}개, ${comma(sum)}개`}</Hush>
      </div>
    </States>
  );
}
