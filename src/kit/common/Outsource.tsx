import { useId, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { Ask } from './Actions';
import { Check, Chips, Field, Go, Head, Kv, Line, Off, comma, flip, num, see } from './desk';
import type { P } from './desk';
import { josa } from './josa';
import { Mark } from './People';
import { Pick, Say, won } from './Place';
import { useSend } from './send';
import { Loading, LoadError, Message, Notice, States, useDemoState } from './States';

/*
 * WSDS 1.26.0 외주 관리 8종.
 * 회사와 값은 지어낸 예시다. 누구 잘못인지 화면이 정하지 않는다. 며칠 안에 줘야 하는지, 늦으면 어떻게 되는지는 앱이 넘긴다고 본다.
 */

/* ── 작업 맡기기 ── */

/** 시작하기 전에 할 일과 값, 검사할 기준을 글로 보낸다. 받아들인 때를 남기고, 양쪽이 같은 글을 본다. */
export function WorkOrder({ thumb = false }: P = {}) {
  const [f, setF] = useState({ what: '나무 상자 200개 짜기', price: '4800000', test: '', day: '2027-01-15' });
  const [bad, setBad] = useState<string[]>([]);
  const [step, setStep] = useState<'form' | 'sent' | 'yes' | 'ask'>('form');
  const [reply, setReply] = useState('');
  const demo = useDemoState((s) => { setF({ what: '나무 상자 200개 짜기', price: '4800000', test: ['sent', 'yes', 'ask', 'failed', 'early'].includes(s) ? '모서리가 벌어지지 않음, 크기 차이 3mm 안' : '', day: '2027-01-15' }); setBad(s === 'bad' ? ['test'] : []); setStep(s === 'sent' || s === 'early' ? 'sent' : s === 'yes' ? 'yes' : s === 'ask' ? 'ask' : 'form'); setReply(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const names: Record<string, string> = { what: '할 일', price: '값', test: '검사할 기준', day: '받을 날' };
  const to = (k: string) => box.current?.querySelector<HTMLElement>(`[data-k="${k}"] :is(input, textarea)`)?.focus();
  const go = () => { const miss = Object.keys(names).filter((k) => !f[k as keyof typeof f].trim() || (k === 'price' && !num(f.price))); setBad(miss); if (miss.length) { to(miss[0]); return; } send.go(() => { setStep('sent'); send.reset(); }); };
  const put = (k: keyof typeof f) => (v: string) => { setF({ ...f, [k]: v }); setBad(bad.filter((b) => b !== k)); };
  return (
    <States demo={demo} thumb={thumb} more={{ bad: '빠진 칸', sent: '답 기다림', early: '먼저 시작하려 함', ask: '되물음', yes: '받아들임' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={{ form: '한울목공에 맡길 일', sent: '한울목공의 답을 기다려요', ask: '한울목공이 물어봤어요', yes: '한울목공이 받아들였어요' }[step]} sub={{ form: '일을 시작하기 전에 글로 보내요', sent: '양쪽이 같은 글을 보고 있어요', ask: '답하면 고친 글을 다시 보내요', yes: '12월 25일 금요일 오후 2시 10분. 이 글대로 해요' }[step]} />
        <Off demo={demo} text="쓴 글은 기기에 남아요. 이어지면 보낼 수 있어요." />
        {step === 'form' && !thumb && <div ref={box} className="fa-form">{bad.length > 0 && <Notice title={`${josa(bad.map((b) => names[b]).join(', '), '이/가')} 비었어요`} text="채우면 보낼 수 있어요." />}
          <div data-k="what"><Field label="할 일" rows={2} value={f.what} onChange={put('what')} err={bad.includes('what') && '무엇을 맡기는지 써 주세요'} /></div>
          <div data-k="price"><Field label="값, 세금 빼고" unit="원" value={num(f.price) ? comma(num(f.price)) : ''} onChange={put('price')} err={bad.includes('price') && '값을 써 주세요'} hint="받은 날부터 30일 안에 줘요" /></div>
          <div data-k="test"><Field label="검사할 기준" rows={2} value={f.test} onChange={put('test')} err={bad.includes('test') && '무엇을 보고 합격이라고 할지 써 주세요'} hint="여기 쓴 것만 검사해요" /></div>
          <div data-k="day"><Field label="받을 날" type="date" short value={f.day} onChange={put('day')} err={bad.includes('day') && '받을 날을 골라 주세요'} /></div>
          <Line icon="inventory_2">우리가 주는 자재: 소나무 판 420장, 못 6상자</Line>
          {send.failed && <Notice title="보내지 못했어요" text="쓴 글은 그대로 있어요." />}
          <Go send={send} demo={demo} label="글로 보내기" busy="보내는 중" again="다시 보내기" onGo={go} /></div>}
        {(step !== 'form' || thumb) && <Kv rows={[['할 일', f.what], ['값', `${won(num(f.price))}, 세금 빼고`], ['검사할 기준', f.test || '모서리가 벌어지지 않음'], ['받을 날', '1월 15일 금요일'], ['돈 줄 날', '받은 날부터 30일 안']].slice(0, thumb ? 4 : 5) as [string, string][]} />}
        {step === 'sent' && !thumb && <>{demo.is('early') && <Notice title="아직 시작하면 안 돼요" text="한울목공이 받아들인 뒤에 자재를 보내세요. 급하면 전화로 답을 부탁하세요." />}<button className="wc-btn is-outline tw-start" onClick={() => { setStep('form'); see(title); }}>거두고 고치기</button></>}
        {step === 'ask' && <><blockquote className="ai-box">크기 차이 3mm는 안쪽인가요, 바깥쪽인가요?</blockquote><Field label="답" rows={2} value={reply} onChange={setReply} /><button className="wc-btn is-filled tw-start" disabled={!reply.trim()} onClick={() => { setF({ ...f, test: `${f.test} (${reply})` }); setStep('sent'); see(title); }}>기준에 넣어 다시 보내기</button></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 준 자재 맞추기 ── */

const MATS = [{ id: 'a', name: '소나무 판', unit: '장', gave: 420, per: 2, broke: 6 }, { id: 'b', name: '못', unit: '상자', gave: 6, per: 0.02, broke: 0 }];

/** 남아야 할 수를 셈까지 보인다. 다르면 차이만 쓰고 누구 잘못인지 쓰지 않는다. */
export function SuppliedMaterial({ thumb = false, made = 180 }: P & { made?: number } = {}) {
  const [got, setGot] = useState<Record<string, string>>({ a: '54', b: '2' });
  const [why, setWhy] = useState('');
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setGot(s === 'short' || s === 'failed' ? { a: '41', b: '2' } : s === 'over' ? { a: '60', b: '2' } : s === 'blank' ? { a: '', b: '' } : { a: '54', b: '2' }); setWhy(s === 'failed' ? '견본을 만들 때 13장을 더 썼어요' : ''); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLUListElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const rows = MATS.map((m) => { const used = Math.round(made * m.per), left = m.gave - used - m.broke, c = got[m.id].trim() ? num(got[m.id]) : null; return { ...m, used, left, c, d: c === null ? 0 : c - left }; });
  const diff = rows.filter((r) => r.d), blank = rows.some((r) => r.c === null);
  const go = () => { const e = blank ? 'count' : diff.length && !why.trim() ? 'why' : ''; setBad(e); if (e === 'count') { [...area.current!.querySelectorAll('input')].find((i) => !i.value)?.focus(); return; } if (e) { box.current?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ blank: '아직 안 셈', short: '모자람', over: '남음' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? '한울목공에 확인을 부탁했어요' : diff.length ? `${diff.length}가지가 셈과 달라요` : blank ? '남은 자재를 세어 주세요' : '셈과 맞아요'} sub={send.done ? '양쪽이 확인하면 12월 맞추기가 끝나요' : `한울목공, 나무 상자 ${made}개를 만들었어요`} />
        <Off demo={demo} text="센 수는 기기에 남아요." />
        <ul ref={area} className="ou-shows">{rows.slice(0, thumb ? 1 : undefined).map((m) => <li key={m.id}><div className="dk-top"><h4>{m.name}</h4>{m.c === null ? <Mark icon="edit">아직 안 셈</Mark> : m.d ? <Mark state="warn" icon="warning">{`${Math.abs(m.d)}${m.unit} ${m.d < 0 ? '모자라요' : '더 있어요'}`}</Mark> : <Mark state="ok" icon="check_circle">맞아요</Mark>}</div><p>준 것 {m.gave} − 쓴 것 {m.used} − 상한 것 {m.broke} = 남아야 할 것 <b>{m.left}{m.unit}</b></p>{!thumb && !send.done && <Field label={`${m.name}, 센 수`} unit={m.unit} value={got[m.id]} onChange={(v) => { setGot({ ...got, [m.id]: v.replace(/\D/g, '') }); setBad(''); }} err={bad === 'count' && m.c === null && '센 수를 넣어 주세요. 없으면 0이에요'} />}</li>)}</ul>
        {!thumb && !send.done && <>{diff.length > 0 && <Field label="왜 다른지 (아는 만큼)" rows={2} at={box} value={why} onChange={(v) => { setWhy(v); setBad(''); }} err={bad === 'why' && '아는 만큼 써 주세요. 모르면 ‘아직 몰라요’라고 써도 돼요'} hint="예: 견본을 만들 때 더 썼어요" />}{send.failed && <Notice title="보내지 못했어요" text="센 수는 그대로 있어요." />}<Go send={send} demo={demo} label="확인 부탁하기" busy="보내는 중" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : <span className="wc-visually-hidden">{diff.map((r) => `${r.name} ${Math.abs(r.d)}${r.unit} ${r.d < 0 ? '모자라요' : '더 있어요'}`).join(', ')}</span>}</Say>
      </div>
    </States>
  );
}

/* ── 외주 진행 ── */

const WORKS = [
  { id: 'c', name: '포장지 그림', who: '봄디자인', state: 'us', said: '글자를 아직 못 받았어요', when: '어제 오전 11시', done: '', day: '1월 6일 수요일' },
  { id: 'a', name: '나무 상자 200개', who: '한울목공', state: 'late', said: '나무가 늦게 와서 사흘 밀려요', when: '오늘 오전 9시', done: '120 / 200개', pct: 60, day: '1월 18일 월요일', was: '1월 15일 금요일' },
  { id: 'd', name: '손잡이 400개', who: '바른쇠', state: 'quiet', said: '', when: '12월 16일', done: '', day: '1월 8일 금요일' },
  { id: 'b', name: '안쪽 칠', who: '맑은칠', state: 'ok', said: '반쯤 했어요', when: '어제 오후 5시', done: '100 / 200개', pct: 50, day: '1월 12일 화요일' },
];

/** 우리가 넘겨주지 않아 멈춘 것을 먼저 보인다. 말이 없으면 모른다고 쓰고 제때라고 하지 않는다. */
export function VendorProgress({ thumb = false }: P = {}) {
  const [asked, setAsked] = useState<string[]>([]);
  const [gave, setGave] = useState(false);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setAsked(s === 'asked' ? ['d'] : []); setGave(false); setSay(''); });
  const title = useRef<HTMLHeadingElement>(null);
  const list = demo.is('answered') ? WORKS.map((w) => (w.id === 'd' ? { ...w, state: 'ok', said: '모레 다 보내요', when: '방금', done: '380 / 400개', pct: 95 } : w)) : WORKS;
  const ours = !gave;
  return (
    <States demo={demo} thumb={thumb} more={{ asked: '물어봄', answered: '답이 옴' }} show={{ loading: <Loading what="맡긴 일" title="맡긴 일" />, empty: <Message heading="맡긴 일" icon="handyman" title="밖에 맡긴 일이 없어요" text="작업을 맡기면 여기에서 볼 수 있어요." />, offline: null, error: <LoadError what="맡긴 일을" heading="맡긴 일" retry={demo.back} /> }}>
      <div className="wc ai">
        <Head at={title} title={`맡긴 일 ${list.length}개`} sub={ours ? '하나는 우리가 넘겨줄 것을 기다려요' : '우리가 넘겨줄 것은 없어요'} />
        <Off demo={demo} text="아까 받은 소식이에요." />
        <ul className="ou-shows">{list.slice(0, thumb ? 2 : undefined).map((w) => { const us = w.state === 'us' && ours; return <li key={w.id}><div className="dk-top"><h4>{w.name}</h4>{us ? <Mark state="bad" icon="front_hand">우리 차례</Mark> : w.state === 'late' ? <Mark state="warn" icon="schedule">늦어요</Mark> : w.state === 'quiet' ? <Mark state="warn" icon="help">몰라요</Mark> : <Mark state="ok" icon="check_circle">{w.state === 'us' ? '다시 시작함' : '제때'}</Mark>}</div>
          <p>{w.who}{w.said && <> · “{w.said}”<small className="wc-muted"> {w.when}</small></>}{w.state === 'quiet' && ` · ${w.when} 뒤로 말이 없어요. 되고 있는지 몰라요`}</p>
          {w.pct !== undefined && <><span className="lv-bar" role="img" aria-label={`${w.name}, ${w.done}`}><i style={{ width: `${w.pct}%` }} /></span><p className="wc-muted">{w.done}</p></>}
          <p>{w.was ? <>받을 날 {w.day} <s>{w.was}</s></> : `받을 날 ${w.day}`}</p>
          {!thumb && (us ? <button className="wc-btn is-filled tw-start" onClick={() => { setGave(true); setSay('글자를 보냈다고 적었어요.'); see(title); }}>글자 넘겨주기</button> : (w.state === 'quiet' || w.state === 'late') && <button className="wc-btn is-outline tw-start" disabled={asked.includes(w.id) || demo.is('offline')} aria-label={`${w.who}에 물어보기`} onClick={() => { setAsked([...asked, w.id]); setSay(`${w.who}에 물어봤어요.`); }}>{asked.includes(w.id) ? '오늘 물어봤어요' : '물어보기'}</button>)}</li>; })}</ul>
        <Say thumb={thumb}>{say}</Say>
      </div>
    </States>
  );
}

/* ── 외주 검사 ── */

const TESTS = ['모서리가 벌어지지 않음', '크기 차이 3mm 안', '못이 튀어나오지 않음'];

/** 처음 정한 기준만 본다. 다르면 까닭을 적고, 다 본 뒤에 결과를 글로 알린다. */
export function WorkInspection({ thumb = false }: P = {}) {
  const [ans, setAns] = useState<Record<number, 'ok' | 'no'>>({});
  const [why, setWhy] = useState<Record<number, string>>({});
  const [bad, setBad] = useState('');
  const demo = useDemoState((s) => { setAns(s === 'pass' || s === 'failed' ? { 0: 'ok', 1: 'ok', 2: 'ok' } : s === 'some' || s === 'late' ? { 0: 'ok', 1: 'no', 2: 'ok' } : {}); setWhy(s === 'some' ? { 1: '200개 가운데 12개가 5mm 넘게 커요' } : {}); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const seen = Object.keys(ans).length, no = Object.values(ans).filter((a) => a === 'no').length;
  const go = () => { const i = TESTS.findIndex((_, n) => !ans[n]), j = TESTS.findIndex((_, n) => ans[n] === 'no' && !why[n]?.trim()); if (i >= 0 || j >= 0) { setBad(i >= 0 ? `s${i}` : `w${j}`); area.current?.querySelector<HTMLElement>(i >= 0 ? `[data-n="${i}"] input` : `[data-n="${j}"] textarea`)?.focus(); return; } send.go(); };
  return (
    <States demo={demo} thumb={thumb} more={{ some: '다른 것 있음', pass: '모두 맞음', late: '알릴 날이 가까움' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={send.done ? (no ? '고쳐 달라고 알렸어요' : '합격이라고 알렸어요') : '나무 상자 200개를 살펴요'} sub={send.done ? '한울목공에 글로 보냈어요' : `1월 15일 금요일에 받았어요. ${demo.is('late') ? '내일' : '1월 25일 월요일'}까지 알려야 해요`} />
        <Off demo={demo} text="적은 것은 기기에 남아요. 이어지면 알릴 수 있어요." />
        {demo.is('late') && !send.done && <Notice title="내일까지 알려야 해요" text="날을 넘기면 어떻게 되는지는 계약 담당에게 물어보세요." />}
        {!send.done && <div ref={area} className="fa-form">{TESTS.slice(0, thumb ? 2 : undefined).map((t, i) => <fieldset key={t} data-n={i} className="fa-set" aria-describedby={bad === `s${i}` ? `${id}${i}` : undefined}><legend>{i + 1}. {t}</legend><div className="dk-pair">{(['ok', 'no'] as const).map((v) => <label key={v} className="ai-chip"><input type="radio" className="wc-visually-hidden" name={`${id}t${i}`} checked={ans[i] === v} onChange={() => { setAns({ ...ans, [i]: v }); setBad(''); }} /><Icon name={v === 'ok' ? 'check' : 'close'} size={18} />{v === 'ok' ? '맞아요' : '달라요'}</label>)}</div>{bad === `s${i}` && <small id={`${id}${i}`} className="cr-warn">아직 안 봤어요. 하나를 골라 주세요</small>}{ans[i] === 'no' && !thumb && <Field label="어떻게 다른가요?" rows={2} value={why[i] ?? ''} onChange={(v) => { setWhy({ ...why, [i]: v }); setBad(''); }} err={bad === `w${i}` && '몇 개가 어떻게 다른지 써 주세요'} hint="예: 200개 가운데 12개가 5mm 넘게 커요" />}</fieldset>)}</div>}
        {!thumb && !send.done && <><p className="wc-muted">맡길 때 정한 기준 {TESTS.length}가지만 봐요. 새 기준은 다음 일부터 넣어요.</p>{send.failed && <Notice title="알리지 못했어요" text="적은 것은 그대로 있어요." />}<Go send={send} demo={demo} label={no ? '고칠 것 알리기' : seen === TESTS.length ? '합격 알리기' : '결과 알리기'} busy="알리는 중" again="다시 알리기" onGo={go} /></>}
        <Say thumb={thumb}>{send.busy ? '알리는 중이에요.' : seen ? `${TESTS.length}가지 가운데 ${seen}가지를 봤어요.` : ''}</Say>
      </div>
    </States>
  );
}

/* ── 다시 하기 ── */

const PAYERS = ['한울목공이 내요', '우리가 내요', '아직 몰라요'];

/** 고칠 곳은 검사에서 가져온다. 상대가 다르게 보면 그 말을 그대로 보이고, 답하기 전에 값을 깎지 않는다. */
export function ReworkRequest({ thumb = false }: P = {}) {
  const [what, setWhat] = useState<string[]>(['12개가 5mm 넘게 커요']);
  const [pay, setPay] = useState('');
  const [day, setDay] = useState('2027-01-22');
  const [bad, setBad] = useState('');
  const [step, setStep] = useState<'form' | 'sent' | 'yes' | 'no'>('form');
  const demo = useDemoState((s) => { setStep((['sent', 'yes', 'no'] as const).find((x) => x === s) ?? 'form'); setPay(['failed', 'sent', 'yes', 'no'].includes(s) ? PAYERS[0] : ''); setWhat(['12개가 5mm 넘게 커요']); setDay('2027-01-22'); setBad(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), area = useRef<HTMLFieldSetElement>(null), first = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const go = () => { const e = !what.length ? 'what' : !pay ? 'pay' : ''; setBad(e); if (e === 'what') { first.current?.querySelector('input')?.focus(); return; } if (e) { area.current?.querySelector('button')?.focus(); return; } send.go(() => { setStep('sent'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ sent: '답 기다림', yes: '받아들임', no: '다르게 봄' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={{ form: '무엇을 다시 할까요?', sent: '한울목공의 답을 기다려요', yes: '1월 22일 금요일에 다시 받아요', no: '한울목공은 다르게 봐요' }[step]} sub={{ form: '나무 상자 200개, 1월 15일 검사에서 나온 것이에요', sent: '답하기 전에는 값을 바꾸지 않아요', yes: '받으면 고친 것만 다시 살펴요', no: '서로 본 것을 맞춘 뒤에 정해요' }[step]} />
        <Off demo={demo} text="고른 것은 남아요. 이어지면 보낼 수 있어요." />
        {step === 'form' && <><div ref={first}><fieldset className="fa-set" aria-describedby={bad === 'what' ? `${id}w` : undefined}><legend>고칠 곳</legend>{['12개가 5mm 넘게 커요', '2개는 안쪽에 칠이 안 됐어요'].map((x) => <Check key={x} on={what.includes(x)} onFlip={() => { setWhat(flip(what, x)); setBad(''); }} title={x} />)}{bad === 'what' && <small id={`${id}w`} className="cr-warn">고칠 곳을 하나 넘게 골라 주세요</small>}</fieldset></div>
          {!thumb && <><Chips area={area} legend="고치는 값은 누가 내나요?" all={PAYERS} on={[pay]} onPick={(v) => { setPay(v); setBad(''); }} err={bad === 'pay' && '하나를 골라 주세요. 모르면 ‘아직 몰라요’예요'} />
            {what.includes('2개는 안쪽에 칠이 안 됐어요') && <Line icon="info">안쪽 칠은 우리가 나중에 더한 일이에요. 그 값은 우리가 내요</Line>}
            <Field label="다시 받을 날" type="date" short value={day} onChange={setDay} />
            {send.failed && <Notice title="보내지 못했어요" text="고른 것은 그대로 있어요." />}
            <Go send={send} demo={demo} label="다시 해 달라고 하기" busy="보내는 중" again="다시 보내기" onGo={go} /></>}</>}
        {step !== 'form' && <Kv rows={[['고칠 곳', what.join(', ')], ['값', pay || PAYERS[0]]]} />}
        {step === 'no' && <><blockquote className="ai-box">보내 주신 나무 판이 처음부터 5mm 길었어요. 사진을 붙여요.</blockquote><div className="wc-row"><button className="wc-btn is-filled" onClick={() => { setPay(PAYERS[1]); setStep('sent'); see(title); }}>우리가 내기로 하기</button><button className="wc-btn is-outline" onClick={() => { setStep('form'); setPay(''); see(title); }}>다시 정하기</button></div></>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 외주 대금 줄 날 ── */

const BILLS = [
  { id: 'a', who: '맑은칠', what: '안쪽 칠', got: '11월 20일', due: '12월 20일 일요일', left: -5, money: 1320000, stop: '' },
  { id: 'b', who: '봄디자인', what: '포장지 그림', got: '12월 1일', due: '12월 31일 목요일', left: 6, money: 2200000, stop: '강산 팀장의 결재를 기다려요' },
  { id: 'c', who: '바른쇠', what: '손잡이 400개', got: '12월 18일', due: '1월 15일 금요일', left: 21, money: 3080000, stop: '', early: '17일이 일요일이라 앞당겼어요' },
];

/** 받은 날부터 센다. 우리 결재가 안 끝난 것은 우리가 막은 것이라고 쓴다. 이자는 담당에게 물어보게 한다. */
export function PaymentDue({ thumb = false }: P = {}) {
  const [paid, setPaid] = useState<string[]>([]);
  const [ask, setAsk] = useState('');
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { setPaid(s === 'paid' ? ['a', 'b', 'c'] : s === 'calm' ? ['a'] : []); setAsk(''); setNow('a'); setSay(''); send.reset(); });
  const [now, setNow] = useState('a');
  const title = useRef<HTMLHeadingElement>(null);
  const send = useSend(demo, title);
  const left = BILLS.filter((b) => !paid.includes(b.id)), late = left.filter((b) => b.left < 0), b = BILLS.find((x) => x.id === ask);
  return (
    <States demo={demo} thumb={thumb} more={{ calm: '늦은 것 없음', paid: '다 줌' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={late.length ? `${late.length}건은 줄 날이 지났어요` : left.length ? `줄 돈 ${left.length}건` : '줄 돈을 다 줬어요'} sub="일을 받은 날부터 30일로 세요" />
        <Off demo={demo} text="이어져야 돈을 보낼 수 있어요." />
        <ul className="ou-shows">{BILLS.slice(0, thumb ? 2 : undefined).map((x) => { const ok = paid.includes(x.id), over = x.left < 0; return <li key={x.id}><div className="dk-top"><h4>{x.who}</h4>{ok ? <Mark state="ok" icon="check_circle">줬어요</Mark> : over ? <Mark state="bad" icon="error">{`${-x.left}일 지남`}</Mark> : <b>{x.left}일 남음</b>}</div><p>{x.what} · {won(x.money)}, 세금까지</p><p className="wc-muted">{x.got}에 받음 · {x.due}까지{x.early && `. ${x.early}`}</p>
          {!ok && !thumb && <>{x.stop && <Line icon="front_hand" warn>우리 쪽에서 막혔어요. {x.stop}</Line>}{over && <p>늦은 만큼 이자가 붙는지 회계팀에 물어보세요.</p>}{send.failed && now === x.id && <Notice title="보내지 못했어요" text="돈은 나가지 않았어요." />}<div className="wc-row">{x.stop ? <button className="wc-btn is-outline" onClick={() => setSay('강산 팀장에게 다시 부탁했어요.')}>결재 다시 부탁하기</button> : <button className={`wc-btn ${over ? 'is-filled' : 'is-outline'}`} aria-label={`${x.who}에 ${won(x.money)} 보내기`} disabled={demo.is('offline')} aria-disabled={send.busy || undefined} onClick={() => { if (!send.busy) setAsk(x.id); }}>{send.busy && now === x.id ? '보내는 중' : '돈 보내기'}</button>}</div></>}</li>; })}</ul>
        {b && <Ask title={`${b.who}에 ${won(b.money)}을 보낼까요?`} yes="보내기" onNo={() => setAsk('')} onYes={() => { setAsk(''); setNow(b.id); send.go(() => { setPaid([...paid, b.id]); setSay(`${b.who}에 보냈어요.`); send.reset(); }); }}><p>별빛은행 끝자리 0931로 보내요. 보낸 뒤에는 되돌릴 수 없어요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '보내는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}

/* ── 맡긴 일 바꾸기 ── */

/** 전과 뒤를 나란히 쓰고, 상대가 받아들이기 전에는 처음 정한 대로 한다. 이미 한 일의 값은 준다. */
export function ScopeChange({ thumb = false }: P = {}) {
  const [n, setN] = useState('260');
  const [price, setPrice] = useState('6240000');
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState<'form' | 'sent' | 'yes' | 'other' | 'no'>('form');
  const demo = useDemoState((s) => { setN(s === 'less' ? '100' : '260'); setPrice(s === 'less' ? '2880000' : '6240000'); setBad(false); setStep((['sent', 'yes', 'other', 'no'] as const).find((x) => x === s) ?? 'form'); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), box = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const send = useSend(demo, title);
  const q = num(n), p = num(price), gap = p - 4800000, late = q > 200 ? '1월 21일 목요일' : '1월 15일 금요일', ends = step === 'yes' || step === 'no';
  const go = () => { if (!q || q === 200) { setBad(true); box.current?.focus(); return; } send.go(() => { setStep('sent'); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ less: '줄이기', sent: '답 기다림', other: '다른 값을 부름', yes: '받아들임', no: '거절함' }} show={{ failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={{ form: '맡긴 일을 바꿀까요?', sent: '한울목공의 답을 기다려요', other: '한울목공이 다른 값을 말했어요', yes: '일이 바뀌었어요', no: '처음 정한 대로 해요' }[step]} sub={{ form: '나무 상자, 지금까지 120개를 만들었어요', sent: '받아들이기 전에는 처음 정한 대로 해요', other: '셋을 견줘 보고 정해 주세요', yes: '첫 번째로 바뀐 것이에요. 12월 25일 금요일', no: '한울목공이 1월에는 더 만들 수 없다고 했어요' }[step]} />
        <Off demo={demo} text="쓴 것은 남아요. 이어지면 보낼 수 있어요." />
        {step === 'form' && !thumb && <div className="fa-form"><Field label="바꿀 수" unit="개" at={box} value={q ? comma(q) : ''} onChange={(v) => { setN(v); setPrice(String(num(v) * 24000)); setBad(false); }} err={bad && '200개와 다른 수를 넣어 주세요'} hint="처음 정한 수는 200개예요" /><Field label="바꿀 값, 세금 빼고" unit="원" value={p ? comma(p) : ''} onChange={setPrice} hint="하나에 24,000원으로 셈했어요" /></div>}
        <table className="lv-bill ou-diff dk-diff"><caption className="wc-visually-hidden">전과 뒤</caption><thead><tr><td /><th scope="col">처음</th><th scope="col">{step === 'other' ? '우리' : '바꾸면'}</th>{step === 'other' && <th scope="col">상대</th>}</tr></thead><tbody>{([['수', '200개', `${comma(q)}개`, '260개'], ['값', '480만 원', `${comma(p / 10000)}만 원`, '680만 원'], ['받을 날', '1월 15일', late.slice(0, -4), '1월 25일']] as const).map(([k, a, b, c]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td><b>{step === 'no' ? '그대로' : a === b ? '그대로' : b}</b></td>{step === 'other' && <td><b>{c}</b></td>}</tr>)}</tbody></table>
        {!ends && step !== 'other' && <p>{gap > 0 ? `값이 ${won(gap)} 늘고 엿새 늦게 받아요.` : gap < 0 ? `값이 ${won(-gap)} 줄어요.` : '값은 그대로예요.'}</p>}
        {!ends && q < 120 && <Line icon="info">이미 만든 120개 값 {won(2880000)}은 그대로 줘요</Line>}
        {!thumb && step === 'form' && <>{send.failed && <Notice title="보내지 못했어요" text="쓴 것은 그대로 있어요." />}<Go send={send} demo={demo} label="바꿔도 되는지 묻기" busy="묻는 중" again="다시 묻기" onGo={go} /></>}
        {step === 'sent' && <button className="wc-btn is-outline tw-start" onClick={() => { setStep('form'); see(title); }}>거두기</button>}
        {step === 'other' && <><blockquote className="ai-box">밤에도 일해야 해서 값이 더 들어요. 25일이면 낮에만 해도 돼요.</blockquote><div className="tr-two"><button className="wc-btn is-outline" onClick={() => { setPrice('6800000'); setStep('yes'); see(title); }}>상대 값으로 하기</button><button className="wc-btn is-outline" onClick={() => { setStep('no'); see(title); }}>처음대로 하기</button></div></>}
        <Say thumb={thumb}>{send.busy ? '묻는 중이에요.' : ''}</Say>
      </div>
    </States>
  );
}

/* ── 외주 직원 권한 ── */

type Guest = { id: string; name: string; firm: string; see: string[]; end: string; left: number; last: string };
const GUESTS: Guest[] = [
  { id: 'a', name: '김솔', firm: '봄디자인', see: ['포장지 그림'], end: '12월 31일 목요일', left: 6, last: '어제' },
  { id: 'b', name: '한결', firm: '한울목공', see: ['나무 상자 도면', '검사 결과'], end: '1월 29일 금요일', left: 35, last: '11월 2일' },
];
const FILES = ['포장지 그림', '나무 상자 도면', '검사 결과', '고객 주소'];

/** 끝나는 날이 없으면 만들 수 없다. 필요한 것만 고르게 하고, 닫으면 바로 막힌다. */
export function VendorAccess({ thumb = false }: P = {}) {
  const [list, setList] = useState(GUESTS);
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: '', end: '' });
  const [pick, setPick] = useState<string[]>([]);
  const [bad, setBad] = useState('');
  const [ask, setAsk] = useState<Guest | null>(null);
  const [say, setSay] = useState('');
  const demo = useDemoState((s) => { const w = ['new', 'wide', 'failed'].includes(s); setList(GUESTS); setOpen(w); setF(s === 'failed' || s === 'wide' ? { name: '이든', end: '2027-01-29' } : { name: '', end: '' }); setPick(s === 'wide' ? ['고객 주소'] : s === 'failed' ? ['검사 결과'] : []); setBad(''); setAsk(null); setSay(''); send.reset(); });
  const title = useRef<HTMLHeadingElement>(null), name = useRef<HTMLInputElement & HTMLTextAreaElement>(null), end = useRef<HTMLInputElement & HTMLTextAreaElement>(null), area = useRef<HTMLDivElement>(null);
  const send = useSend(demo, title);
  const id = useId();
  const day = (d: string) => new Date(`${d}T00:00`).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' });
  const go = () => { const e = !f.name.trim() ? 'name' : !pick.length ? 'pick' : !f.end || f.end <= '2026-12-25' ? 'end' : ''; setBad(e); if (e === 'name') name.current?.focus(); else if (e === 'end') end.current?.focus(); else if (e) area.current?.querySelector('input')?.focus(); if (e) return; send.go(() => { setList([...list, { id: `n${list.length}`, name: f.name, firm: '새로 부름', see: pick, end: day(f.end), left: 30, last: '아직 안 들어옴' }]); setSay(`${f.name} 님을 불렀어요.`); setOpen(false); send.reset(); }); };
  return (
    <States demo={demo} thumb={thumb} more={{ new: '새로 부름', wide: '고객 정보 고름' }} show={{ empty: <Message heading="밖의 사람 권한" icon="badge" title="들어올 수 있는 밖의 사람이 없어요" text="맡긴 일에 자료가 필요할 때 한 사람씩 불러요." />, failed: null, offline: null }}>
      <div className="wc ai">
        <Head at={title} title={`밖의 사람 ${list.length}명이 볼 수 있어요`} sub="끝나는 날이 되면 저절로 닫혀요" />
        <Off demo={demo} text="닫기는 이어져야 할 수 있어요. 급하면 보안 담당에게 전화하세요." />
        <ul className="ou-shows">{list.slice(0, thumb ? 2 : undefined).map((g) => <li key={g.id}><div className="dk-top"><h4>{g.name}, {g.firm}</h4>{g.left < 7 && <Mark state="warn" icon="schedule">{`${g.left}일 남음`}</Mark>}</div><p>{g.see.join(', ')}</p><p className="wc-muted">{g.end}까지 · 마지막에 쓴 날 {g.last}</p>{g.last === '11월 2일' && <p>한 달 넘게 쓰지 않았어요. 필요 없으면 닫으세요.</p>}{!thumb && <div className="lv-acts"><button className="wc-btn is-outline" aria-label={`${g.name} 님 닫기`} disabled={demo.is('offline')} onClick={() => setAsk(g)}>닫기</button><button className="wc-btn is-text" aria-label={`${g.name} 님 30일 늘리기`} disabled={demo.is('offline') || g.left > 60} onClick={() => { setList(list.map((x) => (x.id === g.id ? { ...x, left: x.left + 30, end: x.id === 'a' ? '1월 30일 토요일' : '2월 28일 일요일' } : x))); setSay(`${g.name} 님을 30일 늘렸어요.`); }}>30일 늘리기</button></div>}</li>)}</ul>
        {!thumb && (open ? <div className="ai-box fa-form"><h4>새로 부르기</h4><Field label="이름" at={name} value={f.name} onChange={(v) => { setF({ ...f, name: v }); setBad(''); }} err={bad === 'name' && '한 사람의 이름을 써 주세요'} hint="여럿이 한 계정을 쓰지 않아요" /><div ref={area}><fieldset className="fa-set" aria-describedby={bad === 'pick' ? `${id}p` : undefined}><legend>볼 수 있는 것</legend>{FILES.map((x) => <Check key={x} on={pick.includes(x)} onFlip={() => { setPick(flip(pick, x)); setBad(''); }} title={x} />)}{bad === 'pick' && <small id={`${id}p`} className="cr-warn">일에 필요한 것을 골라 주세요</small>}</fieldset></div>{pick.includes('고객 주소') && <Notice title="고객 정보가 보여요" text="맡긴 일에 꼭 필요한지 보안 담당에게 먼저 물어보세요." />}<Field label="끝나는 날" type="date" short at={end} value={f.end} onChange={(v) => { setF({ ...f, end: v }); setBad(''); }} err={bad === 'end' && '내일 뒤의 날을 골라 주세요. 없이는 만들 수 없어요'} />{send.failed && <Notice title="부르지 못했어요" text="쓴 것은 그대로 있어요." />}<div className="wc-row"><Go send={send} demo={demo} label="부르기" busy="부르는 중" again="다시 부르기" onGo={go} /><button className="wc-btn is-text" onClick={() => { setOpen(false); see(title); }}>그만두기</button></div></div> : <button className="wc-btn is-filled tw-start" disabled={demo.is('offline')} onClick={() => { setOpen(true); setF({ name: '', end: '' }); setPick([]); see(name); }}><Icon name="person_add" size={20} />새로 부르기</button>)}
        {ask && <Ask danger title={`${ask.name} 님을 닫을까요?`} yes="닫기" onNo={() => setAsk(null)} onYes={() => { setList(list.filter((x) => x.id !== ask.id)); setSay(`${ask.name} 님은 이제 들어올 수 없어요.`); setAsk(null); see(title); }}><p>바로 볼 수 없게 돼요. 이미 받아 간 파일은 남을 수 있으니 지워 달라고 부탁하세요.</p></Ask>}
        <Say thumb={thumb}>{send.busy ? '부르는 중이에요.' : say}</Say>
      </div>
    </States>
  );
}
