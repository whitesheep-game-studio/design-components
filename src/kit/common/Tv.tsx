import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, FormEvent, KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { josa } from './josa';
import { useLater } from './later';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';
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

/*
 * WSDS 1.24.0 방송·영상 8종.
 * 작품, 채널, 사람은 지어낸 예시다. 영상을 틀거나 기록을 보내지 않는다. 등급의 정식 이름은 앱이 넘긴다.
 */
type P = { thumb?: boolean };

const see = (r: { current: HTMLElement | null }) => setTimeout(() => r.current?.focus());
const Shot = ({ label, hide }: { label: string; hide?: boolean }) => <span className="lv-shot" aria-hidden="true" data-hide={hide || undefined}><Icon name={hide ? 'visibility_off' : 'movie'} size={24} /><small>{label}</small></span>;
const Bar = ({ part, label }: { part: number; label: string }) => <span className="lv-bar" role="img" aria-label={label}><i style={{ width: `${part}%` }} /></span>;

/* ── 작품 보기 ── */

/** 등급은 숫자와 까닭을 함께 쓴다. 줄거리는 앞부분만, 뒷이야기는 눌러야 보인다. 더 드는 돈은 버튼에 쓴다. */
export function TitleDetail({ thumb = false }: P = {}) {
  const demo = useDemoState((s) => { setMore(false); setKeep(s === 'saved'); setAsk(false); setSay(''); });
  const [more, setMore] = useState(false);
  const [keep, setKeep] = useState(false);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const id = useId();
  const mid = demo.is('resume'), pay = demo.is('pay'), soon = demo.is('later'), kid = demo.is('kid');
  return (
    <States demo={demo} thumb={thumb} more={{ resume: '보던 것', pay: '따로 사야 함', leaving: '곧 내려감', later: '아직 안 나옴', kid: '볼 수 없는 등급', saved: '담음' }} show={{ loading: <Loading what="작품" shape="media" title="바람이 머문 집" />, offline: null, error: <LoadError what="작품을" heading="바람이 머문 집" retry={demo.back} /> }}>
      <div className="wc ai">
        <figure className="lv-cover" aria-hidden="true"><svg viewBox="0 0 320 130"><path d="M0 104 90 58l60 34 70-52 100 58v32H0Z" /><rect x="138" y="58" width="52" height="42" /><path data-roof d="M130 60 164 34l34 26Z" /><circle cx="262" cy="30" r="13" /></svg></figure>
        <div><h3>바람이 머문 집</h3><p className="wc-muted">2026년 · 드라마 · 8회, 한 회에 50분쯤</p></div>
        <p className="lv-rate"><b>15</b><span><b>15세 이상</b><small>무서운 장면과 거친 말이 조금 있어요</small></span></p>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 회가 없어서 지금은 볼 수 없어요." />}
        {demo.is('leaving') && <Notice kind="info" title="1월 3일까지 볼 수 있어요" text="하루에 한 회씩 보면 다 볼 수 있어요." />}
        {kid && <Notice kind="info" lock title="이 화면에서는 볼 수 없어요" text="12세까지 볼 수 있게 정해 두었어요. 어른이 보는 사람을 바꿀 수 있어요." />}
        <p>오래 비어 있던 바닷가 집에 세 식구가 이사 온다. 밤마다 창문이 저절로 열린다.</p>
        {!thumb && <><button className="wc-btn is-outline tw-start" aria-expanded={more} aria-controls={`${id}m`} onClick={() => setMore(!more)}>{more ? '뒷이야기 가리기' : '뒷이야기 보기 (내용을 알게 돼요)'}</button>
          <p id={`${id}m`} hidden={!more}>창문을 연 것은 전에 살던 할머니가 남긴 풍경 장치였다. 식구들은 장치를 고치며 서로의 이야기를 듣는다.</p>
          <dl className="tr-kv"><div><dt>말</dt><dd>한국어</dd></div><div><dt>자막</dt><dd>한국어, 영어, 청각장애인용 한국어</dd></div><div><dt>화면해설</dt><dd>1회부터 4회까지 있어요</dd></div></dl></>}
        {mid && <div><Bar part={62} label="3회 19분 남았어요" /><p className="lv-under">3회를 보고 있었어요. 19분 남았어요</p></div>}
        {!thumb && !kid && <div className="wc-row"><button className="wc-btn is-filled" disabled={soon || demo.is('offline')} onClick={() => (pay ? setAsk(true) : setSay(mid ? '3회를 보던 데서 틀어요. (예시)' : '1회를 틀어요. (예시)'))}>{soon ? '1월 8일 금요일에 나와요' : pay ? `8회 모두 ${won(9900)}에 사기` : mid ? '3회 이어 보기' : '1회 보기'}</button><button className="wc-btn is-outline" aria-pressed={keep} onClick={() => { setKeep(!keep); setSay(keep ? '볼 것에서 뺐어요.' : soon ? '볼 것에 담았어요. 나오면 알려 드려요.' : '볼 것에 담았어요.'); }}><Icon name={keep ? 'check' : 'add'} size={18} />{keep ? '담았어요' : '볼 것에 담기'}</button>{mid && <button className="wc-btn is-text" onClick={() => setSay('1회를 처음부터 틀어요. (예시)')}>처음부터</button>}</div>}
        {pay && !thumb && <p className="wc-muted">이용권에 들어 있지 않아요. 사면 이 계정에서 계속 볼 수 있어요.</p>}
        {ask && <Ask title={`${won(9900)}을 낼까요?`} yes="사기" no="그만두기" onNo={() => setAsk(false)} onYes={() => { setAsk(false); setSay('사는 화면을 열어요. (예시)'); }}><p>바람이 머문 집 8회를 모두 사요. 보기 시작하면 돌려받을 수 없어요.</p></Ask>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 회차 고르기 ── */

export type Episode = { n: number; name: string; mins: number; seen: number; text: string; day?: string };
const SEASONS: Record<string, Episode[]> = {
  '시즌 1': [{ n: 1, name: '이사 온 날', mins: 52, seen: 52, text: '세 식구가 바닷가 집에 온다.' }, { n: 2, name: '열린 창문', mins: 48, seen: 48, text: '밤마다 창문이 열린다.' }, { n: 3, name: '다락의 소리', mins: 50, seen: 31, text: '다락에서 풍경 소리가 난다.' }, { n: 4, name: '편지', mins: 51, seen: 0, text: '벽 뒤에서 오래된 편지가 나온다.' }],
  '시즌 2': [{ n: 1, name: '돌아온 여름', mins: 49, seen: 0, text: '한 해 뒤, 손님이 찾아온다.', day: '1월 8일 금요일 오후 8시' }],
};
const leftOf = (e: Episode) => (e.day ? `${e.day}에 나와요` : e.seen >= e.mins ? '봤어요' : e.seen ? `${e.mins - e.seen}분 남았어요` : `${e.mins}분`);

/** 다음에 볼 회를 맨 위에 한 번 더 둔다. 안 본 회의 이야기는 가린다. 봤어요는 직접 바꾸고 되돌린다. */
export function EpisodeList({ thumb = false, seasons = SEASONS }: P & { seasons?: Record<string, Episode[]> } = {}) {
  const [data, setData] = useState(seasons);
  const [season, setSeason] = useState('시즌 1');
  const demo = useDemoState((s) => { setSeason(s === 'coming' ? '시즌 2' : '시즌 1'); setData(seasons); setGot(s === 'saved' || s === 'offline' ? { '시즌 1-4': 'done' } : s === 'failed' ? { '시즌 1-4': 'failed' } : {}); });
  const [got, setGot] = useState<Record<string, 'busy' | 'done' | 'failed'>>({});
  const [hide, setHide] = useState(true);
  const [say, setSay] = useState('');
  const later = useLater();
  const id = useId();
  const list = data[season], next = list.find((e) => !e.day && e.seen < e.mins);
  const key = (e: Episode) => `${season}-${e.n}`;
  const cut = demo.is('offline');
  const save = (e: Episode) => { const k = key(e); if (got[k] === 'done') { setGot(({ [k]: _, ...rest }) => rest); setSay(`${e.n}회를 기기에서 지웠어요.`); return; } setGot((g) => ({ ...g, [k]: 'busy' })); setSay(`${e.n}회를 받고 있어요.`); later(1200, () => { const bad = demo.is('failed'); setGot((g) => ({ ...g, [k]: bad ? 'failed' : 'done' })); setSay(bad ? `${e.n}회를 받지 못했어요.` : `${e.n}회를 받았어요.`); }); };
  const mark = (e: Episode) => { const on = e.seen >= e.mins; setData({ ...data, [season]: list.map((x) => (x.n === e.n ? { ...x, seen: on ? 0 : x.mins } : x)) }); setSay(on ? `${e.n}회를 안 본 것으로 바꿨어요.` : `${e.n}회를 봤다고 표시했어요.`); };
  return (
    <States demo={demo} thumb={thumb} more={{ coming: '아직 안 나옴', saved: '받아 둠' }} show={{ loading: <Loading what="회차" title="바람이 머문 집" />, failed: null, offline: null, error: <LoadError what="회차를" heading="바람이 머문 집" retry={demo.back} /> }}>
      <div className="wc ai">
        <h3>바람이 머문 집</h3>
        {cut && <Notice kind="offline" title="인터넷이 끊겼어요" text="받아 둔 4회만 볼 수 있어요." />}
        {next && <div className="ai-box"><p className="wc-muted">다음에 볼 회</p><h4>{next.n}회 {next.name}</h4>{next.seen > 0 && <Bar part={(next.seen / next.mins) * 100} label={`${next.mins - next.seen}분 남았어요`} />}<div className="wc-row"><button className="wc-btn is-filled" disabled={cut && got[key(next)] !== 'done'} onClick={() => setSay(`${next.n}회를 틀어요. (예시)`)}>{next.seen ? `이어 보기, ${next.mins - next.seen}분 남음` : `${next.n}회 보기`}</button></div></div>}
        {!thumb && <><div className="wc-row"><label className="ai-field lv-side"><span>시즌</span><select className="ws-select" value={season} onChange={(e) => { setSeason(e.target.value); setSay(`${e.target.value}, ${data[e.target.value].length}회가 있어요.`); }}>{Object.keys(data).map((s) => <option key={s}>{s}</option>)}</select></label><label className="tr-switch"><input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} /><span>안 본 회의 이야기 가리기</span></label></div>
          <ol className="lv-eps" aria-label={`${season} 회차`}>{list.map((e) => { const seen = e.seen >= e.mins, dark = hide && !e.seen && !e.day, g = got[key(e)]; return <li key={e.n} aria-labelledby={`${id}${e.n}`}><Shot label={`${e.n}회`} hide={dark} /><div className="ai-grow"><b id={`${id}${e.n}`}>{e.n}회 {e.name}</b><small>{leftOf(e)}{g === 'done' && ' · 받아 뒀어요'}</small>{!seen && e.seen > 0 && <Bar part={(e.seen / e.mins) * 100} label={`${e.mins - e.seen}분 남았어요`} />}<p className="wc-muted">{dark ? '이야기를 가려 뒀어요' : e.text}</p>{g === 'failed' && <p className="cr-warn">받지 못했어요. 자리가 모자란지 봐 주세요</p>}
            {!e.day && <span className="lv-acts"><button className="wc-btn is-text" aria-label={`${e.n}회 보기`} disabled={cut && g !== 'done'} onClick={() => setSay(`${e.n}회를 틀어요. (예시)`)}>보기</button><button className="wc-btn is-text" aria-label={`${e.n}회 봤어요`} aria-pressed={seen} onClick={() => mark(e)}><Icon name={seen ? 'check_circle' : 'radio_button_unchecked'} size={18} />봤어요</button><button className="wc-btn is-text" aria-label={`${e.n}회 ${g === 'done' ? '받은 것 지우기' : g === 'busy' ? '받는 중' : g === 'failed' ? '다시 받기' : '받아 두기'}`} disabled={cut && g !== 'done'} aria-disabled={g === 'busy' || undefined} onClick={() => { if (g !== 'busy') save(e); }}>{g === 'done' ? '받은 것 지우기' : g === 'busy' ? '받는 중' : g === 'failed' ? '다시 받기' : '받아 두기'}</button></span>}</div></li>; })}</ol></>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 볼 것 목록 ── */

export type Wish = { id: string; name: string; mins: number; kind: string; until?: string };
const WISHES: Wish[] = [{ id: 'a', name: '구름을 접는 사람', mins: 24, kind: '짧은 영화', until: '12월 27일' }, { id: 'b', name: '별빛 우체국', mins: 96, kind: '영화' }, { id: 'c', name: '산이 부르는 소리', mins: 47, kind: '다큐멘터리' }, { id: 'd', name: '바람이 머문 집 3회', mins: 19, kind: '드라마, 보던 것' }];

/** 곧 내려가는 것을 먼저 둔다. 골라 줘요는 담은 것 안에서만 고르고 까닭을 쓴다. */
export function WatchList({ thumb = false, wishes = WISHES }: P & { wishes?: Wish[] } = {}) {
  const [list, setList] = useState(wishes);
  const demo = useDemoState((s) => { setList(wishes); setTime(s === 'nomatch' ? 15 : 0); setGone(null); setPick(''); setSay(''); });
  const [time, setTime] = useState(0);
  const [pick, setPick] = useState('');
  const [gone, setGone] = useState<{ w: Wish; at: number } | null>(null);
  const [say, setSay] = useState('');
  const undo = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const fits = list.filter((w) => !time || w.mins <= time).sort((a, b) => Number(!!b.until) - Number(!!a.until));
  const one = list.find((w) => w.id === pick);
  const filter = (t: number) => { setTime(t); setPick(''); setSay(`${list.filter((w) => !t || w.mins <= t).length}편이 있어요.`); };
  return (
    <States demo={demo} thumb={thumb} more={{ nomatch: '맞는 것 없음' }} show={{ loading: <Loading what="볼 것" title="볼 것" />, empty: <Message heading="볼 것" icon="bookmark" title="담은 것이 없어요" text="보고 싶은 작품에서 볼 것에 담기를 누르세요." action="작품 둘러보기" onAction={demo.back} />, offline: null, error: <LoadError what="볼 것을" heading="볼 것" retry={demo.back} /> }}>
      <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>볼 것 {list.length}편</h3>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="목록은 볼 수 있어요. 뺀 것은 이어지면 맞춰요." />}
        {!thumb && <fieldset className="fa-set"><legend>오늘 볼 수 있는 때</legend><div className="ai-ways">{([[0, '상관없어요'], [15, '15분'], [30, '30분'], [60, '1시간']] as [number, string][]).map(([t, l]) => <button key={t} className="ai-chip" aria-pressed={time === t} onClick={() => filter(t)}>{l}{t > 0 && '까지'}</button>)}</div></fieldset>}
        {one && <div className="ai-box" role="status"><h4>{one.name}, 어때요?</h4><p>{one.until ? `${one.until}에 내려가서 먼저 골랐어요.` : time ? `${time}분 안에 다 볼 수 있어요.` : '담은 것 가운데 가장 짧아요.'}</p><button className="wc-btn is-filled" onClick={() => setSay(`${josa(one.name, '을/를')} 틀어요. (예시)`)}>{one.name} 보기</button></div>}
        {fits.length ? <ul className="ai-list">{fits.slice(0, thumb ? 3 : undefined).map((w) => <li key={w.id}><span className="ai-grow"><b>{w.name}</b><small>{w.mins}분 · {w.kind}</small></span>{w.until && <Mark state="warn" icon="schedule">{`${w.until}까지`}</Mark>}{!thumb && <button className="wc-icon-btn" aria-label={`${w.name} 빼기`} onClick={() => { setGone({ w, at: list.indexOf(w) }); setList(list.filter((x) => x.id !== w.id)); if (pick === w.id) setPick(''); see(undo); }}><Icon name="close" size={20} /></button>}</li>)}</ul> : <p>{time ? `${time}분 안에 볼 것이 없어요. 때를 늘려 보세요.` : '담은 것을 다 뺐어요.'}</p>}
        {gone && <p className="wc-row"><span className="ai-grow">{josa(gone.w.name, '을/를')} 뺐어요</span><button ref={undo} className="wc-btn is-outline" onClick={() => { setList([...list.slice(0, gone.at), gone.w, ...list.slice(gone.at)]); setGone(null); setSay('되돌렸어요.'); see(title); }}>되돌리기</button></p>}
        {!thumb && fits.length > 0 && <button className="wc-btn is-outline tw-start" onClick={() => { const best = fits.find((w) => w.until) ?? [...fits].sort((a, b) => a.mins - b.mins)[0]; const next = best.id === pick ? fits[(fits.indexOf(best) + 1) % fits.length] : best; setPick(next.id); }}>{one ? '다른 것 골라 줘요' : '하나 골라 줘요'}</button>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 이어 보기 ── */

export type Half = { id: string; name: string; sub: string; mins: number; left: number; where: string };
const HALVES: Half[] = [{ id: 'a', name: '바람이 머문 집', sub: '3회', mins: 50, left: 19, where: '어제 거실 텔레비전에서' }, { id: 'b', name: '별빛 우체국', sub: '영화', mins: 96, left: 71, where: '11월 2일에 휴대폰에서' }, { id: 'c', name: '산이 부르는 소리', sub: '1회', mins: 47, left: 2, where: '12월 23일에 휴대폰에서' }];

/** 남은 때를 분으로 쓴다. 두 기기가 다르면 묻고, 끝나는 글만 남았으면 다음 회를 권한다. */
export function ContinueWatching({ thumb = false, halves = HALVES }: P & { halves?: Half[] } = {}) {
  const [list, setList] = useState(halves);
  const demo = useDemoState((s) => { setList(halves); setGone(null); setAsk(s === 'two'); setSay(''); });
  const [gone, setGone] = useState<{ h: Half; at: number } | null>(null);
  const [ask, setAsk] = useState(false);
  const [say, setSay] = useState('');
  const undo = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const play = (h: Half, how: string) => { setAsk(false); setSay(`${h.name} ${h.sub}, ${how} 틀어요. (예시)`); };
  return (
    <States demo={demo} thumb={thumb} more={{ two: '기기마다 다름' }} show={{ loading: <Loading what="보던 것" title="이어 보기" />, empty: <Message heading="이어 보기" icon="play_circle" title="보던 것이 없어요" text="보다가 멈추면 여기에서 이어 볼 수 있어요." />, offline: null, error: <LoadError what="보던 것을" heading="이어 보기" retry={demo.back} /> }}>
      <div className="wc ai">
        <h3 ref={title} tabIndex={-1}>이어 보기</h3>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="다른 기기에서 본 데는 이어진 뒤에 맞춰요." />}
        {ask && <div className="ai-box" role="group" aria-label="어디서부터 볼까요?"><h4>바람이 머문 집 3회, 어디서부터 볼까요?</h4><p>기기마다 본 데가 달라요.</p><div className="wc-row"><button className="wc-btn is-outline" onClick={() => play(list[0], '31분부터')}>31분부터 (텔레비전, 어제)</button><button className="wc-btn is-outline" onClick={() => play(list[0], '12분부터')}>12분부터 (휴대폰, 그저께)</button></div></div>}
        {list.length === 0 && <p>목록이 비었어요.</p>}
        <ul className="lv-halves">{list.slice(0, thumb ? 2 : undefined).map((h) => { const end = h.left <= 3, old = h.where.startsWith('11월'); return <li key={h.id}><Shot label={h.sub} /><div className="ai-grow"><b>{h.name}</b><small>{end ? '끝나는 글만 남았어요' : `${h.left}분 남았어요`} · {h.where}</small><Bar part={((h.mins - h.left) / h.mins) * 100} label={`${h.left}분 남았어요`} />
          {!thumb && <span className="lv-acts"><button className="wc-btn is-filled" aria-label={`${h.name} ${end ? '2회 보기' : '이어 보기'}`} disabled={demo.is('offline')} onClick={() => play(h, end ? '다음 회를' : '보던 데서')}>{end ? '2회 보기' : '이어 보기'}</button>{old && <button className="wc-btn is-text" aria-label={`${h.name} 앞 이야기 1분 보기`} disabled={demo.is('offline')} onClick={() => play(h, '앞 이야기를 1분으로')}>앞 이야기 1분</button>}<button className="wc-btn is-text" aria-label={`${h.name} 목록에서 빼기`} onClick={() => { setGone({ h, at: list.indexOf(h) }); setList(list.filter((x) => x.id !== h.id)); see(undo); }}>빼기</button></span>}</div></li>; })}</ul>
        {gone && <p className="wc-row"><span className="ai-grow">{josa(gone.h.name, '을/를')} 뺐어요. 본 기록은 남아 있어요</span><button ref={undo} className="wc-btn is-outline" onClick={() => { setList([...list.slice(0, gone.at), gone.h, ...list.slice(gone.at)]); setGone(null); setSay('되돌렸어요.'); see(title); }}>되돌리기</button></p>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 편성표 ── */

type Show = { id: string; name: string; from: number; to: number; state?: 'late' | 'off' };
type Channel = { no: number; name: string; shows: Show[] };
const T = (h: number, m = 0) => h * 60 + m;
const CHANNELS: Channel[] = [
  { no: 7, name: '한빛', shows: [{ id: 'a', name: '저녁 소식', from: T(20), to: T(21) }, { id: 'b', name: '우리 동네 밥상', from: T(21), to: T(22) }] },
  { no: 11, name: '별빛', shows: [{ id: 'c', name: '겨울 농구: 구름 대 바다', from: T(19), to: T(21, 30) }, { id: 'd', name: '밤의 노래', from: T(21, 30), to: T(23) }] },
  { no: 13, name: '구름', shows: [{ id: 'e', name: '산이 부르는 소리', from: T(20), to: T(20, 50) }, { id: 'f', name: '짧은 영화 모음', from: T(20, 50), to: T(22, 30) }] },
];
const clock = (m: number) => { const h = Math.floor(m / 60) % 24, k = m % 60; return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${k ? ` ${k}분` : ''}`; };
const short = (m: number) => clock(m).replace(/^오[전후] /, '');

/** 지금 하는 것과 끝나는 때를 먼저 쓴다. 좁으면 채널마다 목록이 되고, 늦어지면 두 때를 함께 쓴다. */
export function ProgramGuide({ thumb = false, channels = CHANNELS, now = T(20, 25) }: P & { channels?: Channel[]; now?: number } = {}) {
  const demo = useDemoState((s) => { setPick(s === 'late' || s === 'off' ? 'd' : ''); setBells(s === 'bell' ? ['b'] : []); setSay(''); });
  const [pick, setPick] = useState('');
  const [bells, setBells] = useState<string[]>([]);
  const [before, setBefore] = useState('10');
  const [say, setSay] = useState('');
  const grid = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const list = channels.map((c) => ({ ...c, shows: c.shows.map((s) => (s.id === 'd' && demo.is('late', 'off') ? { ...s, state: demo.is('late') ? ('late' as const) : ('off' as const) } : s)) }));
  const all = list.flatMap((c) => c.shows.map((s) => ({ ...s, ch: c })));
  const one = all.find((s) => s.id === pick), on = one && one.from <= now && now < one.to;
  const from = T(20), to = T(22, 30), x = (m: number) => ((Math.min(Math.max(m, from), to) - from) / (to - from)) * 100;
  const key = (e: KeyboardEvent) => { const cells = [...(grid.current?.querySelectorAll<HTMLButtonElement>('button') ?? [])], i = cells.indexOf(document.activeElement as HTMLButtonElement); if (i < 0) return; const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; const row = { ArrowDown: 1, ArrowUp: -1 }[e.key]; let next: HTMLButtonElement | undefined; if (step) next = cells[i + step]; if (row) { const r = Number(cells[i].dataset.row) + row; next = cells.find((c) => Number(c.dataset.row) === r); } if (next) { e.preventDefault(); next.focus(); } };
  return (
    <States demo={demo} thumb={thumb} more={{ late: '늦어짐', off: '안 함', bell: '알림 켬' }} show={{ loading: <Loading what="편성표" shape="table" title="편성표" />, empty: <Message heading="편성표" icon="tv_off" title="이날의 편성표가 아직 없어요" text="보통 한 주 앞까지 나와요." action="오늘로 가기" onAction={demo.back} />, offline: null, error: <LoadError what="편성표를" heading="편성표" retry={demo.back} /> }}>
      <div className="wc ai">
        <div><h3>12월 25일 금요일</h3><p className="wc-muted">지금은 {clock(now)}</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="아침에 받은 편성표예요. 바뀌었을 수 있어요." />}
        <div className="lv-guide" ref={grid} onKeyDown={key} role="group" aria-label="채널마다 하는 방송. 화살표로 옮겨요">
          <div className="lv-ticks" aria-hidden="true">{[T(20), T(21), T(22)].map((t) => <span key={t} style={{ left: `${x(t)}%` }}>{short(t)}</span>)}<i style={{ left: `${x(now)}%` }} /></div>
          {list.slice(0, thumb ? 2 : undefined).map((c, r) => <div key={c.no} className="lv-ch"><b><span>{c.no}</span>{c.name}</b><div className="lv-lane">{c.shows.map((s) => { const live = s.from <= now && now < s.to; const word = s.state === 'late' ? '30분 늦어져요' : s.state === 'off' ? '오늘은 안 해요' : ''; return <button key={s.id} data-row={r} tabIndex={thumb ? -1 : undefined} data-now={live || undefined} data-off={s.state === 'off' || undefined} aria-pressed={pick === s.id} aria-label={`${c.name} 채널, ${clock(s.from)}부터 ${clock(s.to)}까지, ${s.name}${live ? ', 지금 해요' : ''}${word ? `, ${word}` : ''}`} style={{ '--at': `${x(s.from)}%`, '--wide': `${x(s.to) - x(s.from)}%` } as CSSProperties} onClick={() => { setPick(s.id); see(card); }}><b>{s.name}</b><small>{live ? `지금, ${short(s.to)}까지` : word || `${short(s.from)}부터`}</small></button>; })}</div></div>)}</div>
        {!thumb && one && <div className="ai-box"><h4 ref={card} tabIndex={-1}>{one.name}</h4><p>{one.ch.no}번 {one.ch.name} · {one.state === 'late' ? <><s>{clock(one.from)}</s> {clock(one.from + 30)}부터 {clock(one.to + 30)}까지. 앞의 농구가 길어졌어요</> : one.state === 'off' ? '오늘은 하지 않아요. 1월 1일 같은 때에 해요' : `${clock(one.from)}부터 ${clock(one.to)}까지${on ? `, ${one.to - now}분 남았어요` : ''}`}</p>
          {one.state !== 'off' && (on ? <button className="wc-btn is-filled" disabled={demo.is('offline')} onClick={() => setSay(`${one.ch.name} 채널을 틀어요. (예시)`)}>지금 보기</button> : <div className="wc-row"><label className="ai-field lv-side"><span>언제 알릴까요?</span><select id={`${id}b`} className="ws-select" value={before} onChange={(e) => setBefore(e.target.value)}><option value="0">시작할 때</option><option value="10">10분 전</option><option value="30">30분 전</option></select></label><button className={`wc-btn ${bells.includes(one.id) ? 'is-outline' : 'is-filled'}`} aria-pressed={bells.includes(one.id)} aria-label={`${one.name} 알림`} onClick={() => { const had = bells.includes(one.id); setBells(had ? bells.filter((b) => b !== one.id) : [...bells, one.id]); setSay(had ? '알림을 껐어요.' : `${clock(one.from + (one.state === 'late' ? 30 : 0) - Number(before))}에 알려 드려요.`); }}><Icon name="notifications" size={18} filled={bells.includes(one.id)} />{bells.includes(one.id) ? '알림 켜짐' : '알림 받기'}</button></div>)}</div>}
        {!thumb && !one && <p className="wc-muted">방송을 누르면 알림을 켜거나 볼 수 있어요.</p>}
        <Say thumb={thumb}>{say || (bells.length && !one ? '우리 동네 밥상 알림이 켜져 있어요.' : '')}</Say>
      </div>
    </States>
  );
}

/* ── 방송 대화 ── */

type Line = { id: number; who: string; text: string; host?: boolean; hidden?: boolean; state?: 'busy' | 'failed'; mine?: boolean };
const LINES: Line[] = [{ id: 1, who: '바다', text: '소리가 이제 잘 들려요' }, { id: 2, who: '하늘', text: '화면 왼쪽 위에 뭐예요?' }, { id: 3, who: '별빛지기', text: '왼쪽 위는 오늘의 기온이에요', host: true }, { id: 4, who: '구름', text: '눈이 오네요!' }, { id: 5, who: '나무', text: '거기 어디예요?' }];
const COMING = ['저도 가 봤어요', '다음에는 어디로 가요?', '노래가 좋아요', '손이 시려 보여요'];

/** 위로 올리면 멈추고 새 말의 수만 보인다. 느리게 하기에서는 언제 쓸 수 있는지 쓴다. 못 보낸 말은 남긴다. */
export function LiveChat({ thumb = false }: P = {}) {
  const [lines, setLines] = useState(LINES);
  const [wait, setWait] = useState(0);
  const demo = useDemoState((s) => { setLines(s === 'failed' ? [...LINES, { id: 90, who: '나', text: '여기 눈이 많이 와요', mine: true, state: 'failed' }] : LINES); setStop(s === 'paused'); setNews(s === 'paused' ? 3 : 0); setWait(0); setOff(false); setText(''); setMenu(0); });
  const [stop, setStop] = useState(false);
  const [news, setNews] = useState(0);
  const [text, setText] = useState('');
  const [off, setOff] = useState(false);
  const [menu, setMenu] = useState(0);
  const [say, setSay] = useState('');
  const box = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const seq = useRef(100);
  const later = useLater();
  const id = useId();
  const end = demo.is('ended'), slow = demo.is('slow'), mute = demo.is('muted'), cut = demo.is('offline');
  const down = () => { setStop(false); setNews(0); setTimeout(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }); };
  useEffect(() => { if (!stop && box.current) box.current.scrollTop = box.current.scrollHeight; }, [lines, stop]);
  useEffect(() => { if (thumb || end || cut || off) return; const t = setInterval(() => { const n = seq.current++; if (stop) setNews((v) => v + 1); setLines((l) => [...l, { id: n, who: ['하늘', '구름', '나무', '바다'][n % 4], text: COMING[n % 4] }].slice(-40)); }, 6000); return () => clearInterval(t); }, [thumb, end, cut, off, stop]);
  useEffect(() => { if (!wait) return; const t = setTimeout(() => setWait(wait - 1), 1000); return () => clearTimeout(t); }, [wait]);
  const send = (words: string, old?: number) => { const n = old ?? seq.current++; setLines((l) => (old ? l.map((x) => (x.id === old ? { ...x, state: 'busy' } : x)) : [...l, { id: n, who: '나', text: words, mine: true, state: 'busy' }])); down(); later(700, () => { const bad = demo.is('failed'); setLines((l) => l.map((x) => (x.id === n ? { ...x, state: bad ? 'failed' : undefined } : x))); setSay(bad ? '보내지 못했어요. 다시 보낼 수 있어요.' : '보냈어요.'); if (!bad && slow) setWait(20); }); };
  const go = (e: FormEvent) => { e.preventDefault(); if (!text.trim() || wait) { input.current?.focus(); return; } send(text.trim()); setText(''); input.current?.focus(); };
  return (
    <States demo={demo} thumb={thumb} more={{ paused: '멈추고 읽기', slow: '느리게 하기', muted: '쓸 수 없음', ended: '끝남' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div className="wc-row"><h3 className="ai-grow">대화{end && ' (방송이 끝났어요)'}</h3>{!thumb && <button className="wc-btn is-text" aria-pressed={off} onClick={() => setOff(!off)}>{off ? '대화 켜기' : '대화 끄기'}</button>}</div>
        {cut && <Notice kind="offline" title="다시 잇고 있어요" text="그동안의 말은 이어지면 한꺼번에 보여요." />}
        {off ? <p>대화를 껐어요. 방송만 볼 수 있어요.</p> : <>
          <p className="lv-pin"><Icon name="keep" size={18} /><span><b>별빛지기</b> 전화번호와 집 주소는 쓰지 마세요</span></p>
          <div className="lv-chat"><ul ref={box} tabIndex={thumb ? -1 : 0} aria-label="주고받은 말" onScroll={(e) => { const b = e.currentTarget; const far = b.scrollHeight - b.scrollTop - b.clientHeight > 40; if (far && !stop) setStop(true); if (!far && stop && !demo.is('paused')) { setStop(false); setNews(0); } }}>{(thumb ? lines.slice(0, 4) : lines).map((l) => <li key={l.id} data-mine={l.mine || undefined}>{l.hidden ? <span className="wc-muted">{l.who} 님의 말을 가렸어요. 나에게만 안 보여요 <button className="wc-btn is-text" aria-label={`${l.who} 님의 말 다시 보기`} onClick={() => setLines(lines.map((x) => (x.id === l.id ? { ...x, hidden: false } : x)))}>다시 보기</button></span> : <><span className="ai-grow"><b>{l.who}</b>{l.host && <Mark icon="mic">진행</Mark>} {l.text}{l.state === 'busy' && <small> 보내는 중</small>}{l.state === 'failed' && <small className="cr-warn"> 보내지 못했어요</small>}</span>{l.state === 'failed' ? <button className="wc-btn is-text" aria-label={`“${l.text}” 다시 보내기`} onClick={() => send(l.text, l.id)}>다시 보내기</button> : !thumb && !l.mine && !l.host && (menu === l.id ? <span className="lv-acts"><button className="wc-btn is-text" aria-label={`${l.who} 님의 말 가리기`} onClick={() => { setLines(lines.map((x) => (x.id === l.id ? { ...x, hidden: true } : x))); setMenu(0); setSay(`${l.who} 님의 말을 가렸어요.`); }}>가리기</button><button className="wc-btn is-text" aria-label={`${l.who} 님의 말 알리기`} onClick={() => { setMenu(0); setSay('알리는 화면을 열어요. (예시)'); }}>알리기</button></span> : <button className="wc-icon-btn" aria-label={`${l.who} 님의 말 더 보기`} onClick={() => { setMenu(l.id); setStop(true); }}><Icon name="more_vert" size={18} /></button>)}</>}</li>)}</ul>
            {!thumb && stop && !end && <button className="wc-btn is-filled lv-new" onClick={() => { down(); if (demo.is('paused')) demo.back(); }}><Icon name="arrow_downward" size={18} />{news ? `새 말 ${news}개 보기` : '맨 아래로'}</button>}</div>
          {!thumb && !end && (mute ? <Notice kind="info" lock title="오후 9시까지 쓸 수 없어요" text="같은 말을 여러 번 써서 진행하는 사람이 멈췄어요. 읽을 수는 있어요." /> : <form className="ai-line-form" onSubmit={go}><label className="wc-visually-hidden" htmlFor={`${id}t`}>할 말</label><input ref={input} id={`${id}t`} className="wc-input" value={text} maxLength={100} placeholder="할 말" autoComplete="off" aria-describedby={slow ? `${id}s` : undefined} onChange={(e) => setText(e.target.value)} /><button className="wc-btn is-filled" disabled={cut} aria-disabled={!!wait || undefined}>보내기</button></form>)}
          {!thumb && slow && <p id={`${id}s`} className="wc-muted">{wait ? `${wait}초 뒤에 또 쓸 수 있어요` : '말이 많아 20초에 한 번씩 쓸 수 있어요'}</p>}</>}
        <Say thumb={thumb}>{stop && news ? `멈춰 있어요. 새 말이 ${news}개 있어요.` : say}</Say>
      </div>
    </States>
  );
}

/* ── 함께 보기 ── */

type Guest = { name: string; state: 'ready' | 'wait' | 'behind' | 'cannot'; note?: string };

/** 누가 멈췄는지 이름을 쓰고, 뒤처지면 얼마나인지 쓰고 맞출지 묻는다. 카메라와 마이크는 꺼 둔다. */
export function WatchParty({ thumb = false }: P = {}) {
  const base: Guest[] = [{ name: '바다', state: 'ready' }, { name: '하늘', state: 'wait' }];
  const [play, setPlay] = useState<'wait' | 'play' | 'pause'>('wait');
  const [who, setWho] = useState('나');
  const demo = useDemoState((s) => { setPlay(['playing', 'behind', 'offline'].includes(s) ? 'play' : s === 'paused' ? 'pause' : 'wait'); setWho(s === 'paused' ? '바다' : '나'); setGuests(s === 'cannot' ? [base[0], { name: '하늘', state: 'cannot', note: '이용권이 없어 볼 수 없어요' }] : s === 'normal' ? base : base.map((g) => ({ ...g, state: 'ready' }))); setLag(s === 'behind' ? 8 : 0); setMic(false); setLeft(false); setSay(''); });
  const [guests, setGuests] = useState<Guest[]>(base);
  const [lag, setLag] = useState(0);
  const [mic, setMic] = useState(false);
  const [left, setLeft] = useState(false);
  const [say, setSay] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  const over = demo.is('ended'), host = demo.is('nohost'), cut = demo.is('offline');
  const waiting = guests.filter((g) => g.state === 'wait'), cannot = guests.filter((g) => g.state === 'cannot');
  const head = left ? '함께 보기에서 나왔어요' : over ? '다 봤어요' : host ? '방을 연 바다 님이 나갔어요' : play === 'wait' ? '별빛 우체국, 함께 볼까요?' : play === 'play' ? '함께 보고 있어요' : `${who === '나' ? '내가' : `${who} 님이`} 멈췄어요`;
  return (
    <States demo={demo} thumb={thumb} more={{ playing: '보는 중', paused: '누가 멈춤', behind: '뒤처짐', cannot: '못 보는 사람', nohost: '연 사람이 나감', ended: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>{head}</h3><p className="wc-muted">{left ? '두 사람은 계속 보고 있어요' : over ? '1시간 36분을 함께 봤어요' : play === 'wait' ? '오늘 오후 9시 · 1시간 36분' : `별빛 우체국 · 42분 ${play === 'pause' ? '10초에서 멈춤' : '10초'}`}</p></div>
        {cut && <Notice kind="offline" title="인터넷이 끊겼어요" text="다른 사람은 계속 보고 있어요. 이어지면 같은 데로 갈지 물어볼게요." />}
        {left ? <button className="wc-btn is-outline tw-start" onClick={() => { setLeft(false); see(title); }}>다시 들어가기</button> : host ? <><p>영상은 멈춰 있어요. 다른 사람이 이어서 맡을 수 있어요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setWho('나'); demo.back(); setPlay('pause'); setGuests([{ name: '하늘', state: 'ready' }]); see(title); }}>내가 맡기</button><button className="wc-btn is-outline" onClick={() => { setLeft(true); see(title); }}>나가기</button></div></> : over ? <button className="wc-btn is-outline tw-start" onClick={() => setSay('다음에 볼 것을 골라요. (예시)')}>다음에 볼 것 고르기</button> : <>
          {lag > 0 && <div className="ai-box" role="status"><h4>내가 {lag}초 늦어요</h4><p>맞추면 {lag}초를 건너뛰어요.</p><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setLag(0); setSay('같은 데로 맞췄어요.'); see(title); }}>맞추기</button><button className="wc-btn is-text" onClick={() => { setLag(0); setSay('그대로 봐요.'); see(title); }}>그대로 보기</button></div></div>}
          <ul className="ai-list"><li><span className="ai-grow"><b>나</b></span><Mark state="ok" icon="check">{play === 'wait' ? '준비됐어요' : '보고 있어요'}</Mark></li>{guests.map((g) => <li key={g.name}><span className="ai-grow"><b>{g.name}</b>{g.note && <small>{g.note}</small>}</span>{g.state === 'ready' ? <Mark state="ok" icon="check">{play === 'wait' ? '준비됐어요' : '보고 있어요'}</Mark> : g.state === 'cannot' ? <Mark state="bad" icon="block">볼 수 없어요</Mark> : <Mark icon="hourglass_empty">{play === 'wait' ? '기다리는 중' : '아직 안 들어왔어요'}</Mark>}</li>)}</ul>
          {!thumb && <>{play === 'wait' && <p className="wc-muted">{cannot.length ? `${cannot[0].name} 님은 볼 수 없어요. 다 볼 수 있는 작품으로 바꿀 수도 있어요.` : waiting.length ? `${waiting[0].name} 님을 기다려요. 먼저 시작해도 나중에 들어올 수 있어요.` : '모두 준비됐어요.'} 누구나 멈추고 이을 수 있어요.</p>}
            <div className="wc-row"><button className="wc-btn is-filled" disabled={cut} onClick={() => { const next = play === 'play' ? 'pause' : 'play'; setPlay(next); setWho('나'); setSay(next === 'play' ? '함께 보기 시작했어요.' : '내가 멈췄어요. 모두 멈춰요.'); }}><Icon name={play === 'play' ? 'pause' : 'play_arrow'} size={20} filled />{play === 'play' ? '모두 멈추기' : play === 'pause' ? '이어 보기' : waiting.length || cannot.length ? '먼저 시작하기' : '시작하기'}</button>{play === 'wait' ? <button className="wc-btn is-outline" onClick={() => setSay('초대 주소를 복사했어요. (예시)')}>초대하기</button> : <button className="wc-btn is-outline" aria-pressed={mic} onClick={() => { setMic(!mic); setSay(mic ? '마이크를 껐어요.' : '마이크를 켰어요. 두 사람이 들을 수 있어요. (예시)'); }}><Icon name={mic ? 'mic' : 'mic_off'} size={18} />{mic ? '마이크 켜짐' : '마이크 꺼짐'}</button>}<button className="wc-btn is-text" onClick={() => { setLeft(true); see(title); }}>나가기</button></div></>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 보는 사람 고르기 ── */

type Viewer = { id: string; name: string; age: number; kid?: boolean };
const AGES: [number, string][] = [[0, '전체'], [12, '12세까지'], [15, '15세까지'], [19, '모두']];
const ageName = (n: number) => AGES.find((a) => a[0] === n)![1];
const VIEWERS: Viewer[] = [{ id: 'a', name: '바다', age: 19 }, { id: 'b', name: '하늘', age: 19 }, { id: 'c', name: '별이', age: 0, kid: true }];
const PIN = '1234';

/** 아이 화면에서 나갈 때만 번호를 묻는다. 등급을 바꾸면 무엇이 안 보이는지 쓴다. */
export function ViewerProfiles({ thumb = false }: P = {}) {
  const [list, setList] = useState(VIEWERS);
  const [now, setNow] = useState('a');
  const [ask, setAsk] = useState('');
  const demo = useDemoState((s) => { setList(VIEWERS); setNow(s === 'locked' || s === 'wrong' ? 'c' : 'a'); setAsk(s === 'locked' || s === 'wrong' ? 'a' : ''); setTry(s === 'wrong' ? 4 : 5); setPin(''); setBad(s === 'wrong' ? '번호가 달라요. 4번 더 할 수 있어요' : ''); setEdit(s === 'edit' || s === 'failed' ? 'c' : ''); send.reset(); setDrop(''); });
  const [pin, setPin] = useState('');
  const [left, setTry] = useState(5);
  const [bad, setBad] = useState('');
  const [edit, setEdit] = useState('');
  const [name, setName] = useState('');
  const [drop, setDrop] = useState('');
  const [say, setSay] = useState('');
  const box = useRef<HTMLInputElement>(null);
  const nameBox = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const me = list.find((v) => v.id === now)!, e = list.find((v) => v.id === edit), full = list.length >= 5;
  const choose = (v: Viewer) => { if (v.id === now) return; if (me.kid && !v.kid) { setAsk(v.id); setPin(''); setBad(''); setTimeout(() => box.current?.focus()); return; } setNow(v.id); setAsk(''); setSay(`${v.name}의 화면이에요.`); };
  const enter = (ev: FormEvent) => { ev.preventDefault(); if (!left) return; if (pin.length < 4) { setBad('숫자 네 자리를 써 주세요'); box.current?.focus(); return; } if (pin === PIN) { const v = list.find((x) => x.id === ask)!; setNow(v.id); setAsk(''); setTry(5); setSay(`${v.name}의 화면이에요.`); see(title); return; } setTry(left - 1); setPin(''); setBad(left > 1 ? `번호가 달라요. ${left - 1}번 더 할 수 있어요` : '다섯 번 달랐어요. 계정 메일로 새 번호를 정해 주세요'); box.current?.focus(); };
  const add = () => { const n = name.trim(); const why = !n ? '이름을 써 주세요' : list.some((v) => v.name === n) ? '같은 이름이 있어요' : ''; setBad(why); if (why) { nameBox.current?.focus(); return; } setList([...list, { id: `n${Date.now()}`, name: n, age: 12 }]); setName(''); setSay(`${josa(n, '을/를')} 더했어요. 12세까지 볼 수 있어요.`); };
  return (
    <States demo={demo} thumb={thumb} more={{ locked: '번호를 물음', wrong: '번호가 다름', edit: '바꾸는 중' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <div><h3 ref={title} tabIndex={-1}>누가 볼까요?</h3><p className="wc-muted">지금은 {me.name}의 화면이에요</p></div>
        {demo.is('offline') && <Notice kind="offline" title="인터넷이 끊겼어요" text="고를 수는 있어요. 이름과 등급은 이어진 뒤에 바꿔 주세요." />}
        <ul className="lv-people">{list.map((v) => <li key={v.id}><button aria-pressed={v.id === now} aria-label={`${v.name}, ${v.age === 19 ? '모두 볼 수 있음' : ageName(v.age) + (v.age ? ' 볼 수 있음' : ' 등급만')}`} tabIndex={thumb ? -1 : undefined} onClick={() => choose(v)}><span aria-hidden="true">{v.name.slice(0, 1)}</span><b>{v.name}</b><small>{v.kid && <Icon name="child_care" size={16} />}{v.age === 0 ? '전체 등급만' : ageName(v.age)}</small></button>{!thumb && !me.kid && <button className="wc-btn is-text" aria-label={`${v.name} 바꾸기`} aria-expanded={edit === v.id} disabled={demo.is('offline')} onClick={() => { setEdit(edit === v.id ? '' : v.id); setBad(''); send.reset(); }}>바꾸기</button>}</li>)}</ul>
        {!thumb && ask && <form className="ai-box fa-form" onSubmit={enter}><div className="ai-field"><label htmlFor={`${id}p`}>어른 화면으로 가려면 번호를 넣어 주세요</label><input ref={box} id={`${id}p`} className="wc-input lv-digits" type="password" inputMode="numeric" autoComplete="off" maxLength={4} value={pin} disabled={!left} aria-invalid={!!bad || undefined} aria-describedby={`${id}b`} onChange={(x) => { setPin(x.target.value.replace(/\D/g, '')); setBad(''); }} /><small id={`${id}b`} role={bad ? 'alert' : undefined} className={bad ? 'cr-warn' : ''}>{bad || '예시 번호는 1234예요'}</small></div><div className="wc-row"><button className="wc-btn is-filled" disabled={!left}>확인</button><button type="button" className="wc-btn is-text" onClick={() => { setAsk(''); setBad(''); see(title); }}>{me.name} 화면에 남기</button></div></form>}
        {!thumb && e && !me.kid && <div className="ai-box fa-form"><h4>{josa(e.name, '이/가')} 볼 수 있는 것</h4><div className="ai-ways" role="group" aria-label={`${e.name}의 등급`}>{AGES.map(([n, l]) => <button key={n} className="ai-chip" aria-pressed={e.age === n} aria-disabled={send.busy || undefined} onClick={() => { if (send.busy || n === e.age) return; send.go(() => { setList((x) => x.map((v) => (v.id === e.id ? { ...v, age: n } : v))); send.reset(); setSay(`${e.name}, ${l}로 바꿨어요.`); }); }}>{l}</button>)}</div><p className="wc-muted">{e.age === 19 ? '모든 작품이 보여요.' : `${e.age === 0 ? '12세' : e.age === 12 ? '15세' : '청소년 관람 불가'}부터는 찾기에도 나오지 않아요.`}</p>{send.failed && <Notice title="바꾸지 못했어요" text={`${e.name}의 등급은 ${ageName(e.age)} 그대로예요.`} />}{e.id !== now && <button className="wc-btn is-outline" onClick={() => setDrop(e.id)}>{e.name} 지우기</button>}</div>}
        {!thumb && !me.kid && !edit && (full ? <p className="wc-muted">다섯 사람까지 둘 수 있어요. 더하려면 한 사람을 지워 주세요.</p> : <div className="ai-field"><label htmlFor={`${id}n`}>보는 사람 더하기</label><span className="tw-unit"><input ref={nameBox} id={`${id}n`} className="wc-input ci-short" value={name} maxLength={10} disabled={demo.is('offline')} aria-invalid={(!!bad && !ask) || undefined} aria-describedby={`${id}a`} onChange={(x) => { setName(x.target.value); setBad(''); }} /><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={add}>더하기</button></span><small id={`${id}a`} className={bad && !ask ? 'cr-warn' : ''}>{(!ask && bad) || '사진은 넣지 않아도 돼요'}</small></div>)}
        {drop && <Ask title={`${josa(list.find((v) => v.id === drop)!.name, '을/를')} 지울까요?`} yes="지우기" no="그대로 두기" danger onNo={() => setDrop('')} onYes={() => { const v = list.find((x) => x.id === drop)!; setList(list.filter((x) => x.id !== drop)); setDrop(''); setEdit(''); setSay(`${josa(v.name, '을/를')} 지웠어요.`); see(title); }}><p>본 기록과 볼 것 목록이 함께 사라져요. 되돌릴 수 없어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '바꾸는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}
