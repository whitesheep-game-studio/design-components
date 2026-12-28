import { useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Meter, Sel, pct } from './club';
import { Choose, digits } from './crew';
import type { Box } from './crew';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, Undo, comma, num, see } from './desk';
import type { P } from './desk';
import { clock } from './office';
import { josa } from './josa';
import { Mark } from './People';
import { Say, won } from './Place';
import { useSend } from './send';
import { LoadError, Loading, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.29.0 마케팅 8종.
 * 가게와 수는 지어낸 예시다. 받겠다고 한 사람에게만 보내고, 우연을 결과로 읽지 않고, 없는 급함을 만들지 않는다. 밤 시간과 한도는 앱이 넘긴다고 본다.
 */

/* ── 광고 보내기 전 확인 ── */

/** 빠진 사람을 까닭마다 쓴다. 밤이면 밤에도 받겠다고 한 사람만 남긴다. 표시와 받지 않는 길이 없으면 못 보낸다. */
export function CampaignSend({ thumb = false, all = 1200, no = 260, night = 85, from = 21, to = 8 }: P & { all?: number; /** 받겠다고 안 한 사람 */ no?: number; /** 밤에도 받겠다고 한 사람 */ night?: number; from?: number; to?: number } = {}) {
  const [at, setAt] = useState('10');
  const [text, setText] = useState('겨울 이불을 20% 싸게 팔아요. 1월 3일까지예요.');
  const [ad, setAd] = useState(true);
  const [out, setOut] = useState(true);
  const [bad, setBad] = useState(false);
  const [sure, setSure] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setAt(s === 'night' ? '22' : '10'); setText('겨울 이불을 20% 싸게 팔아요. 1월 3일까지예요.'); setAd(s !== 'miss'); setOut(s !== 'miss'); setBad(false); setSure(false); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null), look = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const h = Number(at), dark = h >= from || h < to, yes = all - no, who = dark ? night : yes, when = `12월 29일 화요일 ${clock(h * 60)}`;
  const go = () => { if (!text.trim() || !ad || !out) { setBad(true); if (!text.trim()) box.current?.focus(); else look.current?.querySelector<HTMLElement>('input:not(:checked)')?.focus(); return; } setSure(true); };
  return (
    <States demo={demo} thumb={thumb} more={{ night: '밤에 보냄', miss: '빠진 것 있음' }} show={{ loading: <Loading what="받을 사람" title="광고 보내기" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="겨울 이불 소식, 문자" title={send.done ? `${comma(who)}명에게 보내기로 했어요` : `${comma(who)}명에게 가요`} big={!send.done} sub={send.done ? `${when}에 가요. 그 10분 전까지 멈출 수 있어요` : when} />
        <Off demo={demo} text="쓴 것은 기기에 남아요. 이어지면 보낼 수 있어요." />
        <Kv rows={[['손님 모두', `${comma(all)}명`], ['받겠다고 안 함', `${comma(no)}명 뺌`], ...(dark ? [['밤에는 안 받음', `${comma(yes - night)}명 뺌`] as [string, string]] : [])]} />
        {dark && !send.done && <Notice kind="info" title={`${clock(from * 60)}부터 ${clock(to * 60)}까지는 따로 허락한 사람만 받아요`} text="낮에 보내면 더 많은 사람이 받아요." />}
        {!thumb && (send.done ? <button className="wc-btn is-outline tw-start" onClick={() => { send.reset(); setSay('멈췄어요. 아무에게도 가지 않았어요.'); see(title); }}>보내기 멈추기</button>
          : <><Sel label="언제 보낼까요?" value={at} all={[['10', '내일 오전 10시'], ['19', '내일 오후 7시'], ['22', '내일 오후 10시']]} onChange={setAt} /><Field label="보낼 말" rows={3} at={box} value={text} onChange={(v) => { setText(v); setBad(false); }} err={bad && !text.trim() && '보낼 말을 써 주세요'} />
            <div ref={look} className="ai-list" role="group" aria-label="꼭 넣을 것"><Check on={ad} onFlip={() => setAd(!ad)} title="맨 앞에 (광고)와 가게 이름" note="포근상점 02-000-0000" />{bad && !ad && <small className="cr-warn" role="alert">광고라는 표시가 있어야 보낼 수 있어요</small>}<Check on={out} onFlip={() => setOut(!out)} title="받지 않는 길" note="돈이 안 드는 번호 080-000-0000" />{bad && !out && <small className="cr-warn" role="alert">받지 않는 길이 있어야 보낼 수 있어요</small>}</div>
            <section className="ai-box"><h4>이렇게 보여요</h4><p>{ad && '(광고) 포근상점 02-000-0000 '}{text}{out && ' 그만 받기 080-000-0000 (무료)'}</p><button className="wc-btn is-outline" disabled={demo.is('offline')} onClick={() => setSay('내 번호로 한 통을 보냈어요. (예시)')}>나에게 먼저 보내 보기</button></section>
            {send.failed && <Notice title="보내기로 하지 못했어요" text="아무에게도 가지 않았어요. 쓴 것은 그대로예요." />}<Go send={send} demo={demo} label={`${comma(who)}명에게 보내기`} busy="정하는 중" again="다시 하기" onGo={go} /></>)}
        {sure && <Ask title={`${comma(who)}명에게 보낼까요?`} no="다시 볼게요" yes="보내기" onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); setSay(''); send.go(); }}><p>{when}에 가요. 가고 나면 되돌릴 수 없어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '정하는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 두 안 견주기 ── */

type Run = { a: [number, number]; b: [number, number]; say: string; sub: string; end?: boolean };
const RUNS: Record<string, Run> = {
  normal: { a: [640, 32], b: [655, 45], say: '아직 몰라요', sub: '지금 앞서 보여도 우연일 수 있어요' },
  better: { a: [2000, 100], b: [2010, 141], say: '“선물 상자 사진”이 나았어요', sub: '정한 사람 수를 다 채웠어요', end: true },
  same: { a: [2005, 101], b: [2000, 104], say: '차이가 없었어요', sub: '이것도 결과예요. 만들기 쉬운 쪽을 쓰면 돼요', end: true },
  broken: { a: [1210, 60], b: [640, 38], say: '시험이 고장 난 것 같아요', sub: '반씩 나눠야 하는데 한쪽이 두 배예요. 이 결과는 쓰지 마세요', end: true },
};

/** 볼 수와 필요한 사람 수를 먼저 정한다. 다 모이기 전에는 어느 쪽이 낫다고 하지 않는다. 차이가 없는 것도 결과다. */
export function AbTest({ thumb = false, need = 2000 }: P & { /** 안마다 필요한 사람. 앱이 셈해 넘긴다 */ need?: number } = {}) {
  const [use, setUse] = useState('');
  const [stop, setStop] = useState(false);
  const [sure, setSure] = useState(false);
  const demo = useDemoState(() => { setUse(''); setStop(false); setSure(false); });
  const title = useRef<HTMLHeadingElement>(null);
  const r = RUNS[demo.state] ?? RUNS.normal, rows: [string, [number, number]][] = [['지금 사진', r.a], ['선물 상자 사진', r.b]], least = Math.min(r.a[0], r.b[0]), broken = demo.is('broken');
  return (
    <States demo={demo} thumb={thumb} more={{ better: '한쪽이 나음', same: '차이 없음', broken: '나누기 고장' }} show={{ loading: <Loading what="시험" title="첫 화면 사진" />, offline: null, error: <LoadError what="시험을" heading="첫 화면 사진" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="첫 화면 사진, 볼 수는 “산 사람” 하나" title={use ? `${josa(use, '을/를')} 쓰기로 했어요` : stop ? '일찍 멈췄어요' : r.say} sub={use ? '언제든 되돌릴 수 있어요' : stop ? '모자란 채 멈춰서 어느 쪽이 나은지 말할 수 없어요' : r.sub} />
        <Off demo={demo} text="아까 받은 수예요." />
        <table className="of-table"><thead><tr><th scope="col">안</th><th scope="col">본 사람</th><th scope="col">산 사람</th><th scope="col">퍼센트</th></tr></thead><tbody>{rows.map(([n, [s, b]]) => <tr key={n}><th scope="row">{n}</th><td data-bad={broken && s === least ? '' : undefined}>{comma(s)}명</td><td>{b}명</td><td>{Math.round((b / s) * 1000) / 10}%</td></tr>)}</tbody></table>
        {!r.end && <Meter name="모인 사람" text={`안마다 ${comma(need)}명 가운데 ${comma(least)}명`} parts={[least]} all={need} />}
        {!thumb && !use && !stop && <>{!r.end && <Line icon="schedule">이대로면 1월 9일쯤 다 모여요</Line>}
          {demo.is('better') && <Line icon="info">돌려 달라고 한 사람은 두 안이 비슷해요 (3명과 4명)</Line>}
          {broken ? <button className="wc-btn is-filled tw-start" onClick={() => demo.set('normal')}>고치고 다시 시작하기</button> : r.end ? <div className="wc-row">{rows.map(([n], i) => <button key={n} className={`wc-btn ${(demo.is('better') ? i === 1 : i === 0) ? 'is-filled' : 'is-outline'}`} onClick={() => { setUse(n); see(title); }}>{n} 쓰기</button>)}</div>
            : <button className="wc-btn is-outline tw-start" onClick={() => setSure(true)}>일찍 멈추기</button>}</>}
        {!thumb && (use || stop) && <button className="wc-btn is-outline tw-start" onClick={() => { setUse(''); setStop(false); see(title); }}>되돌리기</button>}
        {sure && <Ask title="지금 멈출까요?" no="더 기다리기" yes="멈추기" onNo={() => { setSure(false); see(title); }} onYes={() => { setSure(false); setStop(true); see(title); }}><p>사람이 {comma(need - least)}명 모자라요. 앞설 때 멈추면 우연을 차이로 읽기 쉬워요.</p></Ask>}
      </div>
    </States>
  );
}

/* ── 어디서 왔는지 아는 주소 ── */

const OLD = ['instagram', 'kakao', 'newsletter'];
const tidy = (v: string) => v.trim().toLowerCase().replace(/\s+/g, '-');

/** 전에 쓴 이름을 고르게 한다. 사람을 알 수 있는 것은 넣지 못한다. 고친 것을 보인다. */
export function CampaignLink({ thumb = false }: P = {}) {
  const [url, setUrl] = useState('https://example.com/winter');
  const [from, setFrom] = useState('instagram');
  const [name, setName] = useState('');
  const [why, setWhy] = useState('겨울 이불');
  const [bad, setBad] = useState('');
  const [made, setMade] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setUrl(s === 'bad' ? 'example' : 'https://example.com/winter'); setFrom('instagram'); setName(''); setWhy(s === 'person' ? 'noeul@example.com' : '겨울 이불'); setBad(s === 'person' ? 'person' : s === 'bad' ? 'url' : ''); setMade(''); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), c = useRef<Box>(null);
  const src = from === 'new' ? tidy(name) : from, near = from === 'new' && OLD.find((o) => o.startsWith(src.slice(0, 4)) && src.length > 2 && o !== src), slug = tidy(why), person = (v: string) => /@|\d{7,}|\d{3}-\d{3,4}-\d{4}/.test(v);
  const go = () => { const m = !/^https:\/\/[\w-]+\.[\w.-]+/.test(url.trim()) ? 'url' : from === 'new' && (!src || person(src)) ? 'name' : person(why) ? 'person' : !slug ? 'why' : ''; setBad(m); if (m) { (m === 'url' ? a : m === 'name' ? b : c).current?.focus(); return; } setMade(`${url.trim()}?utm_source=${encodeURIComponent(src)}&utm_campaign=${encodeURIComponent(slug)}`); setSay(slug !== why.trim() ? `빈칸을 고쳐 “${slug}”로 넣었어요.` : ''); see(title); };
  const copy = () => { if (demo.is('blocked')) { setSay('복사가 막혀 있어요. 주소를 길게 눌러 복사해 주세요.'); return; } navigator.clipboard?.writeText(made).catch(() => undefined); setSay('주소를 복사했어요.'); };
  return (
    <States demo={demo} thumb={thumb} more={{ bad: '틀린 주소', person: '사람 정보', blocked: '복사 막힘' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} title={made ? '주소를 만들었어요' : '어디에 올릴 주소인가요?'} sub={made ? '열리는지는 확인하지 않았어요. 올리기 전에 한 번 눌러 봐 주세요' : '올릴 곳마다 따로 만들면 어디서 왔는지 알 수 있어요'} />
        <Off demo={demo} text="인터넷 없이도 만들 수 있어요." />
        {made ? <><p className="ai-box cb-url">{made}</p>{!thumb && <div className="wc-row"><button className="wc-btn is-filled" onClick={copy}><Icon name="content_copy" size={18} />복사하기</button><button className="wc-btn is-text" onClick={() => { setMade(''); setSay(''); see(title); }}>하나 더 만들기</button></div>}</>
          : <><Field label="갈 곳" at={a} value={url} onChange={(v) => { setUrl(v); setBad(''); }} err={bad === 'url' && 'https:// 로 시작하는 주소를 넣어 주세요'} />{!thumb && <><Sel label="올릴 곳" value={from} all={[...OLD, ['new', '새 이름 쓰기']]} onChange={(v) => { setFrom(v); setBad(''); see(b); }} hint="전에 쓴 이름을 고르면 결과가 갈라지지 않아요" />
            {from === 'new' && <Field label="새 이름" at={b} value={name} onChange={(v) => { setName(v); setBad(''); }} err={bad === 'name' && '사람 정보 없이 짧은 이름을 넣어 주세요'} hint={near ? `${josa(`“${near}”`, '이/가')} 이미 있어요. 같은 곳이면 그것을 골라 주세요` : undefined} />}
            <Field label="무슨 일로" at={c} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'person' ? '메일이나 전화번호는 넣을 수 없어요. 주소는 누구나 볼 수 있어요' : bad === 'why' && '무슨 일인지 짧게 써 주세요'} hint="예: 겨울 이불" /><button className="wc-btn is-filled tw-start" onClick={go}>주소 만들기</button></>}</>}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 광고비 지켜보기 ── */

type Spot = { id: string; t: string; used: number; cap: number };
const SPOTS: Spot[] = [{ id: 'a', t: '검색 광고', used: 1450000, cap: 1800000 }, { id: 'b', t: '사진 광고', used: 650000, cap: 1200000 }];

/** 이대로면 언제 다 쓰는지 날로 쓴다. 광고 회사의 수는 언제 것인지 쓴다. 옮길 때 두 곳의 뒤를 함께 보인다. */
export function AdSpend({ thumb = false, today = 14, days = 31 }: P & { today?: number; days?: number } = {}) {
  const [list, setList] = useState(SPOTS);
  const [off, setOff] = useState<string[]>([]);
  const [move, setMove] = useState('');
  const [bad, setBad] = useState(false);
  const [open, setOpen] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setList(s === 'over' ? SPOTS.map((x) => ({ ...x, used: x.cap + 40000 })) : s === 'calm' ? SPOTS.map((x) => ({ ...x, used: Math.round(x.cap * 0.44) })) : SPOTS); setOff([]); setMove(''); setBad(false); setOpen(false); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const used = list.reduce((s, x) => s + x.used, 0), cap = list.reduce((s, x) => s + x.cap, 0), run = list.filter((x) => !off.includes(x.id)).reduce((s, x) => s + x.used, 0) / today, last = run ? today + Math.floor((cap - used) / run) : days, pace = (cap / days) * today, n = num(move), free = Math.max(0, list[1].cap - list[1].used);
  const go = () => { if (!n || n > free) { setBad(true); box.current?.focus(); return; } setList(list.map((x) => ({ ...x, cap: x.cap + (x.id === 'a' ? n : -n) }))); setOpen(false); setMove(''); setSay(`사진 광고에서 검색 광고로 ${josa(won(n), '을/를')} 옮겼어요.`); see(title); };
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '알맞게 씀', over: '넘음', late: '수가 늦음' }} show={{ loading: <Loading what="광고비" title="1월 광고비" />, offline: null, error: <LoadError what="광고비를" heading="1월 광고비" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over={`1월 광고비, ${today}일째`} title={used > cap ? `${won(used - cap)}을 더 썼어요` : !run ? '모두 멈춰 있어요' : last < days ? `이대로면 ${last}일에 다 써요` : '달 끝까지 쓸 수 있어요'} big sub={used > cap ? '광고 회사가 늦게 멈춰 조금 넘을 수 있어요' : `${won(cap)} 가운데 ${won(used)} 썼어요. 오늘까지 쓸 몫은 ${won(Math.floor(pace / 1000) * 1000)}이에요`} />
        <Off demo={demo} text="아까 받은 수예요. 이어지면 멈추거나 옮길 수 있어요." />
        {demo.is('late') && <Line icon="schedule" warn>사진 광고의 수는 어제 낮까지예요. 지금은 더 썼을 수 있어요</Line>}
        {list.map((x) => <Meter key={x.id} name={x.t} text={`${won(x.cap)} 가운데 ${won(x.used)}`} parts={[x.used]} all={Math.max(x.cap, x.used)} mark={Math.min(x.cap, (x.cap / days) * today)} over={x.used > x.cap}>{!thumb && <div className="wc-row"><button className="wc-btn is-text" aria-label={`${x.t} ${off.includes(x.id) ? '다시 켜기' : '멈추기'}`} disabled={demo.is('offline')} onClick={() => { const on = off.includes(x.id); setOff(on ? off.filter((i) => i !== x.id) : [...off, x.id]); setSay(on ? `${josa(x.t, '을/를')} 다시 켰어요.` : `${josa(x.t, '을/를')} 멈췄어요. 쓴 돈은 그대로예요.`); }}>{off.includes(x.id) ? '다시 켜기' : '멈추기'}</button>{off.includes(x.id) && <Mark icon="pause">멈춤</Mark>}</div>}</Meter>)}
        <p className="wc-muted">막대의 줄은 오늘까지 쓸 몫이에요. 돈은 저절로 늘지 않아요.</p>
        {!thumb && (open ? <div className="ai-box fa-form"><Field label="사진 광고에서 검색 광고로" unit="원" at={box} value={move && comma(n)} onChange={(v) => { setMove(digits(v)); setBad(false); }} err={bad && (n ? `${won(free)}까지 옮길 수 있어요` : '옮길 돈을 넣어 주세요')} hint={n && n <= free ? `검색 ${won(list[0].cap + n)}, 사진 ${josa(won(list[1].cap - n), '이/가')} 돼요` : undefined} /><div className="wc-row"><button className="wc-btn is-filled" onClick={go}>옮기기</button><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>그만두기</button></div></div>
          : <button className="wc-btn is-outline tw-start" disabled={demo.is('offline') || !free} onClick={() => { setOpen(true); see(box); }}>돈 옮기기</button>)}
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 어디서 사러 왔는지 ── */

const FROM = [{ t: '검색 광고', cost: 1450000, visit: 5200, last: 145, start: 98 }, { t: '소식 메일', cost: 60000, visit: 900, last: 60, start: 24 }, { t: '사진 글', cost: 0, visit: 7400, last: 32, start: 115 }];

/** 온 사람이 아니라 산 사람과 한 명에게 든 돈으로 견준다. 셈하는 길을 바꾸면 수가 달라진다고 쓴다. 모르는 곳을 숨기지 않는다. */
export function ChannelResult({ thumb = false, unknown = 48 }: P & { /** 어디서 왔는지 모르는 산 사람 */ unknown?: number } = {}) {
  const [way, setWay] = useState('last');
  const demo = useDemoState(() => setWay('last'));
  const title = useRef<HTMLHeadingElement>(null);
  const few = demo.is('few'), dark = demo.is('dark') ? 190 : few ? 1 : unknown, list = FROM.map((f) => ({ ...f, n: few ? Math.round(f[way as 'last' | 'start'] / 40) : f[way as 'last' | 'start'] })), sum = list.reduce((s, f) => s + f.n, 0) + dark, top = [...list].sort((a, b) => b.n - a.n)[0];
  return (
    <States demo={demo} thumb={thumb} more={{ few: '산 사람이 적음', dark: '모르는 곳이 많음' }} show={{ loading: <Loading what="결과" title="12월에 산 사람" />, empty: <Message heading="12월에 산 사람" icon="query_stats" title="아직 산 사람이 없어요" text="올린 곳마다 주소를 따로 만들면 여기에 나뉘어 보여요." />, offline: null, error: <LoadError what="결과를" heading="12월에 산 사람" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} over="12월 1일~28일" title={few ? '아직 견주기 일러요' : `${josa(top.t, '으로/로')} 가장 많이 샀어요`} sub={few ? `산 사람이 ${sum}명뿐이라 한 명만 더해도 차례가 바뀌어요` : `산 사람 ${sum}명 가운데 ${top.n}명이에요`} />
        <Off demo={demo} text="아까 받은 결과예요." />
        {!thumb && <Choose legend="여러 곳을 거쳐 왔다면" on={way} onPick={setWay} ways={[{ k: 'last', title: '마지막에 본 곳으로 세기', note: '사게 한 곳이 커 보여요' }, { k: 'start', title: '처음 본 곳으로 세기', note: '알게 한 곳이 커 보여요. 같은 사람이라 수만 달라져요' }]} />}
        {list.map((f) => <Meter key={f.t} name={f.t} text={`산 사람 ${f.n}명 (${pct(f.n, sum)}%)`} parts={[f.n]} all={sum}><small className="wc-muted">{f.cost ? `든 돈 ${won(f.cost)}, 한 명에 ${f.n ? won(Math.round(f.cost / f.n)) : '셈할 수 없음'}` : '든 돈 0원'} · 온 사람 {comma(f.visit)}명</small></Meter>)}
        <Meter name="모르는 곳" text={`산 사람 ${dark}명 (${pct(dark, sum)}%)`} parts={[dark]} all={sum}><small className="wc-muted">주소를 바로 치거나, 알리지 않겠다고 한 분이에요</small></Meter>
        {demo.is('dark') && <Line icon="info" warn>모르는 곳이 가장 많아요. 위의 차례를 그대로 믿지 말아 주세요</Line>}
        <Say thumb={thumb}>{way === 'start' ? '처음 본 곳으로 세었어요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 쿠폰 만들기 ── */

/** 가장 많이 나갈 돈을 셈해 보인다. 퍼센트면 가장 많이 깎는 돈을 정한다. 손님이 볼 조건을 그대로 미리 보인다. */
export function CouponMaker({ thumb = false, price = 30000, cost = 21000 }: P & { /** 가장 많이 팔리는 물건 값 */ price?: number; /** 들어온 값 */ cost?: number } = {}) {
  const [kind, setKind] = useState('won');
  const [off, setOff] = useState('3000');
  const [cap, setCap] = useState('5000');
  const [min, setMin] = useState('20000');
  const [n, setN] = useState('200');
  const [by, setBy] = useState('2027-01-31');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setKind(s === 'loss' ? 'pct' : 'won'); setOff(s === 'loss' ? '40' : '3000'); setCap(s === 'loss' ? '15000' : '5000'); setMin('20000'); setN('200'); setBy('2027-01-31'); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), a = useRef<Box>(null), b = useRef<Box>(null), c = useRef<Box>(null), d = useRef<Box>(null);
  const send = useSend(demo, title);
  const per = kind === 'pct', o = num(off), most = per ? num(cap) : o, cut = per ? Math.min(Math.round((price * o) / 100), num(cap) || price) : o, loss = price - cut < cost, give = per ? `${o}% (${won(num(cap))}까지)` : won(o), [, mm, dd] = (by || '----').split('-').map(Number);
  const go = () => { const m = !o || (per && o > 100) || (!per && o >= num(min)) ? 'off' : per && !num(cap) ? 'cap' : !num(n) ? 'n' : !by || by < '2026-12-29' ? 'by' : ''; setBad(m); if (m) { (m === 'off' ? a : m === 'cap' ? b : m === 'n' ? c : d).current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ loss: '들어온 값보다 쌈' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? '쿠폰을 냈어요' : `많아야 ${won(most * num(n))} 나가요`} big={!send.done} sub={send.done ? '멈춰도 이미 받은 쿠폰은 끝나는 날까지 쓸 수 있어요' : `${won(most)} × ${comma(num(n))}장`} />
        <Off demo={demo} text="쓴 것은 기기에 남아요. 이어지면 낼 수 있어요." />
        {loss && !send.done && <Notice kind="info" title="들어온 값보다 싸게 팔려요" text={`${won(price)}짜리가 ${won(price - cut)}이 돼요. 들어온 값은 ${won(cost)}이에요. 그래도 낼 수 있어요.`} />}
        {!thumb && !send.done && <><Choose legend="어떻게 깎을까요?" on={kind} onPick={(k) => { setKind(k); setOff(k === 'pct' ? '10' : '3000'); setBad(''); }} ways={[{ k: 'won', title: '정한 돈만큼' }, { k: 'pct', title: '퍼센트로', note: '비싼 물건일수록 많이 깎여서 끝을 정해야 해요' }]} />
          <Field label="얼마나" unit={per ? '%' : '원'} at={a} value={off && comma(o)} onChange={(v) => { setOff(digits(v)); setBad(''); }} err={bad === 'off' && (per ? '1부터 100까지 넣어 주세요' : '살 때 드는 가장 적은 돈보다 적게 넣어 주세요')} />{per && <Field label="많아야" unit="원" at={b} value={cap && comma(num(cap))} onChange={(v) => { setCap(digits(v)); setBad(''); }} err={bad === 'cap' && '가장 많이 깎을 돈을 넣어 주세요'} />}
          <Field label="얼마 넘게 살 때" unit="원" value={min && comma(num(min))} onChange={(v) => { setMin(digits(v)); setBad(''); }} /><Field label="몇 장" unit="장" at={c} value={n && comma(num(n))} onChange={(v) => { setN(digits(v)); setBad(''); }} err={bad === 'n' && '몇 장인지 정해 주세요'} /><Field label="언제까지" type="date" short at={d} value={by} onChange={(v) => { setBy(v); setBad(''); }} err={bad === 'by' && '내일이나 그 뒤를 골라 주세요'} /></>}
        <section className="ai-box"><h4>손님은 이렇게 봐요</h4><p><b>{give} 깎아 드려요</b></p><ul className="dk-dots"><li>{won(num(min))} 넘게 살 때</li><li>{by ? `${mm}월 ${dd}일까지` : '끝나는 날 아직'}, {comma(num(n))}장이 다 나가면 끝나요</li><li>다른 쿠폰과 함께 못 써요</li></ul></section>
        {!thumb && !send.done && <>{send.failed && <Notice title="내지 못했어요" text="쓴 것은 그대로 있어요. 손님에게는 아직 안 보여요." />}<Go send={send} demo={demo} label="쿠폰 내기" busy="내는 중" again="다시 내기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 글 올릴 날 ── */

type Post = { id: string; d: number; t: string; at: string; who: string; step: string };
const WEEK = ['월', '화', '수', '목', '금', '토', '일'], DATE = (d: number) => `${d < 4 ? `12월 ${28 + d}일` : `1월 ${d - 3}일`} ${WEEK[d]}요일`;
const POSTS: Post[] = [{ id: 'a', d: 1, t: '이불 고르는 법', at: '사진 글', who: '노을', step: '쓰는 중' }, { id: 'b', d: 2, t: '설 배송 끊는 날', at: '소식 메일', who: '봄이', step: '다 됨' }, { id: 'c', d: 4, t: '새해 인사', at: '사진 글', who: '하늘', step: '다 됨' }];

/** 날짜 차례의 목록이다. 내일 것이 안 됐거나 겹치면 알린다. 날은 고르기로 옮기고 되돌린다. */
export function ContentCalendar({ thumb = false }: P = {}) {
  const [list, setList] = useState(POSTS);
  const [was, setWas] = useState<{ id: string; d: number; to: number } | null>(null);
  const demo = useDemoState((s) => { setList(s === 'clash' ? POSTS.map((p) => (p.id === 'c' ? { ...p, d: 1 } : p)) : s === 'lost' ? [{ id: 'z', d: 0, t: '겨울 이불 소식', at: '사진 글', who: '노을', step: '못 올림' }, ...POSTS] : POSTS); setWas(null); });
  const title = useRef<HTMLHeadingElement>(null), undo = useRef<HTMLButtonElement>(null);
  const clash = list.find((p) => list.some((q) => q.id !== p.id && q.d === p.d && q.at === p.at)), soon = list.find((p) => p.d === 1 && p.step === '쓰는 중'), lost = list.find((p) => p.step === '못 올림'), free = WEEK.filter((_, d) => !list.some((p) => p.d === d));
  const move = (p: Post, d: number) => { setWas({ id: p.id, d: p.d, to: d }); setList(list.map((x) => (x.id === p.id ? { ...x, d } : x))); see(undo); };
  return (
    <States demo={demo} thumb={thumb} more={{ clash: '겹침', lost: '못 올림' }} show={{ loading: <Loading what="올릴 글" title="이번 주 글" />, empty: <Message heading="이번 주 글" icon="calendar_month" title="올릴 글이 없어요" text="꼭 채우지 않아도 돼요. 알릴 것이 생기면 넣어 주세요." />, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="12월 28일~1월 3일" title={lost ? '글 하나를 못 올렸어요' : clash ? '같은 날 같은 곳에 두 개예요' : soon ? '내일 올릴 글이 아직이에요' : `이번 주에 ${list.length}개를 올려요`} sub={`비어 있는 날: ${free.join(', ')}`} />
        <Off demo={demo} text="아까 받은 것이에요. 이어지면 옮길 수 있어요." />
        {lost && <Notice title={`${lost.t}이 올라가지 않았어요`} text="사진 글 쪽에서 다시 로그인해 달라고 해요. 손님에게는 안 보여요." />}
        <ol className="ai-list">{WEEK.map((_, d) => ({ d, posts: list.filter((p) => p.d === d) })).filter((x) => x.posts.length).slice(0, thumb ? 2 : undefined).map((x) => <li key={x.d} className="lv-wrap" data-now={x.d === 0 ? '' : undefined}><div className="ai-grow"><b>{DATE(x.d)}{x.d === 0 ? ', 오늘' : ''}</b>{x.posts.map((p) => <div key={p.id} className="cb-post"><p>{p.t}<small className="wc-muted">{p.at} · {p.who} 님</small></p><Mark state={p.step === '다 됨' ? 'ok' : p.step === '못 올림' ? 'bad' : 'warn'} icon={p.step === '다 됨' ? 'check' : p.step === '못 올림' ? 'error' : 'edit'}>{p.step}</Mark>{!thumb && <Sel hide label={`${p.t}, 올릴 날`} value={String(p.d)} all={WEEK.map((_w, i): [string, string] => [String(i), DATE(i)])} onChange={(v) => move(p, Number(v))} />}</div>)}</div></li>)}</ol>
        {was && !thumb && <Undo at={undo} text={`${josa(list.find((p) => p.id === was.id)!.t, '을/를')} ${DATE(was.to)}로 옮겼어요`} onBack={() => { setList(list.map((p) => (p.id === was.id ? { ...p, d: was.d } : p))); setWas(null); see(title); }} />}
        {!thumb && <p className="wc-muted">슬픈 일이 크게 난 날에는 올리기 전에 멈출지 물어봐요.</p>}
      </div>
    </States>
  );
}

/* ── 후기에 답하기 ── */

/** 모두가 본다고 먼저 쓴다. 전화번호와 주문 번호는 올리기 전에 막는다. 별을 올려 달라고 하면 다시 생각하게 한다. */
export function ReviewReply({ thumb = false, max = 300 }: P & { max?: number } = {}) {
  const [text, setText] = useState('');
  const [bad, setBad] = useState('');
  const [sure, setSure] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setText(s === 'private' ? '010-0000-0000으로 전화 주세요.' : s === 'beg' ? '죄송해요. 별점을 올려 주시면 쿠폰을 드릴게요.' : s === 'failed' ? '상자가 젖어 속상하셨죠. 새것을 보내 드릴게요.' : ''); setBad(''); setSure(false); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<Box>(null);
  const send = useSend(demo, title);
  const beg = /별(점)?을?\s*(올려|고쳐|바꿔)|후기를?\s*(지워|내려)/.test(text);
  const go = () => { const m = !text.trim() ? 'none' : text.length > max ? 'long' : /\[.+\]/.test(text) ? 'fill' : /\d{2,4}-\d{3,4}-\d{4}|\d{8,}|주문 ?번호 ?\d/.test(text) ? 'private' : ''; setBad(m); if (m) { box.current?.focus(); return; } if (beg) setSure(true); else send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ private: '전화번호가 있음', beg: '별을 올려 달라고 함' }} show={{ loading: <Loading what="후기" title="후기" shape="text" />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} over="겨울 이불, 12월 26일" title={send.done ? '답을 올렸어요' : '어떻게 답할까요?'} sub={send.done ? '언제든 고칠 수 있어요. 고치면 “고침”이라고 보여요' : '이 답은 누구나 볼 수 있어요'} />
        <Off demo={demo} text="쓴 것은 기기에 남아요. 이어지면 올릴 수 있어요." />
        <blockquote className="ai-box cb-quote"><p><b>5점 가운데 2점</b></p><p>“상자가 젖어서 이불도 눅눅했어요. 전화도 안 받으시네요.”</p><small className="wc-muted">나무 손님, 12월 27일</small></blockquote>
        {send.done ? <section className="ai-box"><h4>포근상점의 답</h4><p>{text}</p></section> : !thumb && <><div className="wc-row"><button className="wc-btn is-outline" onClick={() => { setText('상자가 젖어 속상하셨죠. 미안해요. [무엇을 해 드릴지]를 해 드릴게요. 다음부터는 [무엇을 고칠지] 할게요.'); setBad(''); setSay('처음 글을 넣었어요. 괄호를 채워 주세요.'); see(box); }}>처음 글 넣기</button></div>
          <Field label="답" rows={4} at={box} value={text} onChange={(v) => { setText(v); setBad(''); }} err={bad === 'none' ? '답을 써 주세요' : bad === 'long' ? `${max}자까지 쓸 수 있어요` : bad === 'fill' ? '[ ] 안을 채우거나 지워 주세요' : bad === 'private' && '전화번호나 주문 번호가 있어요. 모두가 보니 빼 주세요'} hint={`${text.length}/${max}자`} />
          {send.failed && <Notice title="올리지 못했어요" text="쓴 것은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="모두에게 보이게 올리기" busy="올리는 중" again="다시 올리기" onGo={go} /><button className="wc-btn is-text" onClick={() => setSay('욕설이나 거짓처럼 규칙을 어긴 것만 알릴 수 있어요. 별이 적다고 내릴 수는 없어요.')}>규칙을 어긴 후기 알리기</button></div></>}
        {sure && <Ask title="별이나 후기를 바꿔 달라고 썼어요" no="고쳐 쓰기" yes="그대로 올리기" onNo={() => { setSure(false); see(box); }} onYes={() => { setSure(false); send.go(); }}><p>보는 손님이 믿기 어려워해요. 후기 규칙에 걸려 답이 내려갈 수도 있어요. 무엇을 고칠지 쓰는 게 나아요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '올리는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}
