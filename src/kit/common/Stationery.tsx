import type { ReactNode } from 'react';
import { Check, Chips, Field, Go, Head, Line, Off, flip } from './desk';
import type { P } from './desk';
import { Btn, Call, Count, Fail, Hush, keep, useDesk } from './PrintShop';
import { States } from './States';
import './mending.css';
import './hardware.css';
import './stationery.css';

/*
 * WSDS 1.69.0 문구점 8종.
 * 가게와 학교와 물건과 수는 지어낸 예시다. 한도, 크기, 여백, 나이는 앱이 넘기고 가게가 다시 본다.
 * 되돌릴 수 없는 일(코팅, 구멍, 새기기)은 볼 것을 다 누른 다음에만 단추를 연다.
 */

const Pic = ({ h, label, children }: { h: number; label: string; children: ReactNode }) => <svg className="gy-pic pr-pic md-pic" viewBox={`0 0 420 ${h}`} role="img" aria-label={label}>{children}</svg>;
const Ticks = ({ legend, all, on, set }: { legend: string; all: string[]; on: string[]; set: (v: string[]) => void }) => <div role="group" aria-label={legend}>{all.map((x) => <Check key={x} on={on.includes(x)} onFlip={() => set(flip(on, x))} title={x} />)}</div>;

/* ── 반 준비물 챙기기 ── */

export type ClassItem = { name: string; n: string; /** 안내문이 바꿔도 된다고 한 것 */ swap?: string };
export type ClassNote = { room: string; items: ClassItem[]; /** 안내문의 해 */ year: number };
const NOTES: ClassNote[] = [
  { room: '1학년 2반', year: 2027, items: [{ name: '8칸 공책', n: '2권' }, { name: '삼각 연필', n: '5자루', swap: '둥근 연필' }, { name: '색종이', n: '1묶음' }, { name: '딱풀', n: '1개', swap: '물풀' }] },
  { room: '1학년 3반', year: 2026, items: [{ name: '10칸 공책', n: '3권' }, { name: '색연필', n: '12색' }] },
];

/** 안내문에 적힌 대로 담고, 바꿔도 된다고 적힌 것만 바꾼다. */
export function ClassList({ thumb = false, notes = NOTES, year = 2027 }: P & { notes?: ClassNote[]; year?: number } = {}) {
  type V = { step: 'class' | 'none' | 'old' | 'pack' | 'done'; room: string; in: string[]; out: string[]; swap: string[] };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'class', room: notes[0].room, in: [], out: [], swap: [] }), (s) => (({ none: { step: 'none' }, old: { step: 'old', room: notes[1]?.room }, pack: { step: 'pack', in: ['8칸 공책'] }, out: { step: 'pack', in: ['8칸 공책'], out: ['삼각 연필', '색종이'] }, left: { step: 'done', in: ['8칸 공책', '딱풀'], out: ['색종이'], swap: ['삼각 연필'] }, done: { step: 'done', in: ['8칸 공책', '삼각 연필', '색종이', '딱풀'] } }) as Record<string, Partial<V>>)[s] ?? {});
  const note = notes.find((x) => x.room === v.room) ?? notes[0], left = note.items.filter((i) => ![...v.in, ...v.out, ...v.swap].includes(i.name)).length, miss = note.items.filter((i) => v.out.includes(i.name)).map((i) => `${i.name} ${i.n}`);
  const say = { class: '어느 반인가요?', none: '손님이 받은 안내문을 봐요', old: '지난해 안내문이에요', pack: left ? `${left}가지 남았어요` : '다 봤어요', done: miss.length ? `못 산 것 ${miss.length}가지` : '다 담았어요' }[v.step];
  const sub = { class: '아이 이름은 묻지 않아요', none: '다른 반 것으로 짐작해서 담지 않아요', old: `${note.year}년 것이라 올해와 다를 수 있어요`, pack: miss.length ? `없는 것 ${miss.length}가지는 끝에 적어 줘요` : '안내문에 적힌 대로 담아요', done: miss.length ? `${miss.join(', ')}. 적어서 드려요` : '안내문에 적힌 것이 모두 있어요' }[v.step];
  const put = (n: string, to: 'in' | 'out' | 'swap') => { const f = (l: string[]) => l.filter((x) => x !== n); go({ in: f(v.in), out: f(v.out), swap: f(v.swap), [to]: [...f(v[to]), n] }, false); };
  const blank = v.step === 'class' || v.step === 'none', at = (n: string) => (v.in.includes(n) || v.swap.includes(n) ? 'ok' : v.out.includes(n) ? 'bad' : undefined);
  return (
    <States demo={demo} thumb={thumb} more={{ none: '안내문 없음', old: '지난해 안내문', pack: '담는 중', out: '없는 것', left: '못 산 것 있음', done: '다 담음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={blank ? '새 학기 준비물' : `${note.room} 안내문`} title={say} sub={sub} big={v.step === 'old' || (v.step === 'done' && miss.length > 0)} />
        <Off demo={demo} text="받아 둔 안내문으로 담아요." />
        <Pic h={blank ? 120 : 34 + note.items.length * 38} label={blank ? '아직 안 고른 안내문' : `안내문. ${note.items.map((i) => `${i.name} ${at(i.name) === 'ok' ? '담음' : at(i.name) ? '없음' : '아직'}`).join(', ')}`}>
          <path className="st-sheet" data-k={blank ? 'none' : undefined} d={blank ? 'M60 8H330L360 38V112H60Z' : `M20 6H370L400 36V${28 + note.items.length * 38}H20Z`} />
          {blank ? <text className="gl-big" x="210" y="76" textAnchor="middle">?</text> : note.items.map((it, i) => { const y = 38 + i * 38, k = at(it.name); return <g key={it.name}><rect className="st-box" data-k={k} x="42" y={y - 17} width="24" height="24" />{k === 'ok' && <path className="st-tick" d={`M47 ${y - 5}L53 ${y + 2}L62 ${y - 11}`} />}{k === 'bad' && <path className="st-cross" d={`M48 ${y - 11}L60 ${y + 1}M60 ${y - 11}L48 ${y + 1}`} />}<text className="dr-word" x="82" y={y + 2}>{v.swap.includes(it.name) ? it.swap : it.name}</text><text className="dr-word" x="352" y={y + 2} textAnchor="end">{it.n}</text></g>; })}
        </Pic>
        {!thumb && v.step === 'class' && <>{notes.map((n) => <Btn key={n.room} onClick={() => go({ room: n.room, step: n.year < year ? 'old' : 'pack', in: [], out: [], swap: [] })}>{n.room}</Btn>)}<Btn onClick={() => go({ step: 'none' })}>우리 반이 없어요</Btn></>}
        {!thumb && v.step === 'none' && <Btn onClick={() => go({ step: 'class' })}>반 다시 고르기</Btn>}
        {!thumb && v.step === 'old' && <><Btn onClick={() => go({ step: 'none' })}>올해 안내문 보여 달라고 하기</Btn><Btn onClick={() => go({ step: 'pack' })}>손님이 올해도 같대요</Btn></>}
        {!thumb && v.step === 'pack' && <><ul className="hw-rows" aria-label="준비물">{note.items.map((it) => <li key={it.name}><p><b>{it.name}</b><b>{it.n}</b></p>{v.out.includes(it.name) || v.swap.includes(it.name) ? <small>{it.swap ? `안내문에 ${it.swap}도 된다고 적혀 있어요` : '안내문이 정한 물건이라 바꾸지 않아요'}</small> : null}<div className="ai-ways"><button className="ai-chip" aria-label={`${it.name} 담음`} aria-pressed={v.in.includes(it.name)} onClick={() => put(it.name, 'in')}>담음</button><button className="ai-chip" aria-label={`${it.name} 없음`} aria-pressed={v.out.includes(it.name)} onClick={() => put(it.name, 'out')}>없음</button>{it.swap && (v.out.includes(it.name) || v.swap.includes(it.name)) && <button className="ai-chip" aria-label={`${it.swap} 담음`} aria-pressed={v.swap.includes(it.name)} onClick={() => put(it.name, 'swap')}>{it.swap}</button>}</div></li>)}</ul><Btn main off={left > 0} onClick={() => go({ step: 'done' })}>다 챙겼어요</Btn></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go({ step: 'class', in: [], out: [], swap: [] })}>다음 손님 받기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 확대·축소 맞추기 ── */

export type Paper = { name: string; /** 짧은 쪽과 긴 쪽(mm) */ w: number; h: number };
const PAPERS: Paper[] = [{ name: 'A3', w: 297, h: 420 }, { name: 'B4', w: 257, h: 364 }, { name: 'A4', w: 210, h: 297 }, { name: 'B5', w: 182, h: 257 }, { name: 'A5', w: 148, h: 210 }, { name: 'A6', w: 105, h: 148 }];
/** 가로와 세로 가운데 작은 쪽으로 맞추고 소수는 버린다. */
export const copyScale = (a: Paper, b: Paper) => Math.floor(Math.min(b.w / a.w, b.h / a.h) * 100 + 1e-6);

/** 퍼센트를 셈하고, 한 장을 먼저 뽑아 끝을 본 다음에만 여러 장을 연다. */
export function CopyScale({ thumb = false, papers = PAPERS, less = 3, most = 200 }: P & { papers?: Paper[]; /** 잘렸을 때 줄이는 폭(%) */ less?: number; /** 기계가 한 번에 늘리는 가장 큰 비율 */ most?: number } = {}) {
  type V = { step: 'pick' | 'look' | 'many' | 'done'; a: string; b: string; cut: number; n: number };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'pick', a: 'A4', b: 'A3', cut: 0, n: 10 }), (s) => (({ small: { a: 'B4', b: 'A4' }, same: { b: 'A4' }, twice: { a: 'A6', b: 'A3' }, look: { step: 'look' }, cut: { step: 'pick', cut: 1 }, many: { step: 'many' }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const a = papers.find((x) => x.name === v.a) ?? papers[0], b = papers.find((x) => x.name === v.b) ?? papers[0], base = copyScale(a, b), pc = base - v.cut * less, twice = pc > most, mid = papers.find((x) => copyScale(a, x) <= most && copyScale(x, b) <= most);
  const how = pc > 100 ? '늘려요' : pc < 100 ? '줄여요' : '그대로 뽑아요';
  const say = { pick: twice ? '두 번에 나눠 늘려요' : `${pc}%로 ${how}`, look: '끝에 있는 글자를 봐요', many: '몇 장 뽑을까요?', done: `${pc}%로 ${v.n}장 뽑았어요` }[v.step];
  const sub = { pick: twice ? `${pc}%인데 이 기계는 한 번에 ${most}%까지예요` : v.cut ? `잘려서 ${base}%에서 ${v.cut * less}% 줄였어요. 다시 한 장만 뽑아요` : `${a.name}에서 ${b.name}. 한 장만 먼저 뽑아요`, look: '네 귀퉁이까지 다 나왔는지 봐요', many: '첫 장과 같은 비율로 뽑아요', done: '원본을 유리판에서 꺼내 드려요' }[v.step];
  const k = 0.42, aw = a.w * k, ah = a.h * k, bw = b.w * k, bh = b.h * k, iw = a.w * (pc / 100) * k, ih = a.h * (pc / 100) * k;
  return (
    <States demo={demo} thumb={thumb} more={{ small: '줄이기', same: '같은 크기', twice: '두 번에 나눔', look: '첫 장 보기', cut: '잘려서 줄임', many: '여러 장', done: '다 뽑음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${a.name} 원본을 ${b.name} 종이에`} title={say} sub={sub} big={twice || (v.step === 'pick' && v.cut > 0)} />
        <Off demo={demo} text="비율은 이 기기에서 셈해요." />
        <Pic h={210} label={`같은 자로 그린 두 종이. ${a.name} 원본과 ${b.name}에 ${pc}%로 뽑은 모양`}>
          <rect className="st-sheet" x={95 - aw / 2} y={186 - ah} width={aw} height={ah} /><path className="st-lines" d={`M${95 - aw / 2 + 10} ${200 - ah}h${aw - 20}M${95 - aw / 2 + 10} ${212 - ah}h${aw - 20}M${95 - aw / 2 + 10} ${224 - ah}h${(aw - 20) / 2}`} /><text className="dr-word" x="95" y="206" textAnchor="middle">{a.name}</text>
          <path className="hw-size" d="M176 110H214M202 98L216 110L202 122" />
          <rect className="st-sheet" x={310 - bw / 2} y={186 - bh} width={bw} height={bh} /><rect className="st-ink" x={310 - iw / 2} y={186 - bh / 2 - ih / 2} width={iw} height={ih} /><text className="dr-word" x="310" y="206" textAnchor="middle">{b.name}</text><text className="gl-big" x="310" y={198 - bh / 2} textAnchor="middle">{pc}%</text>
        </Pic>
        {!thumb && v.step === 'pick' && <><Chips legend="원본" all={papers.map((p) => p.name)} on={[v.a]} onPick={(x) => go({ a: x, cut: 0 }, false)} /><Chips legend="뽑을 종이" all={papers.map((p) => p.name)} on={[v.b]} onPick={(x) => go({ b: x, cut: 0 }, false)} />{pc > 140 && <Line icon="info">많이 늘리면 글자가 흐려져요</Line>}<Btn main off={twice} onClick={() => go({ step: 'look' })}>한 장 먼저 뽑기</Btn>{twice && mid && <Btn onClick={() => go({ b: mid.name })}>{`${mid.name} 크기로 먼저 늘리기`}</Btn>}</>}
        {!thumb && v.step === 'look' && <><Btn main onClick={() => go({ step: 'many' })}>다 나왔어요</Btn><Btn onClick={() => go({ step: 'pick', cut: v.cut + 1 })}>끝이 잘렸어요</Btn></>}
        {!thumb && v.step === 'many' && <><Count name="장수" n={v.n} min={1} max={99} unit="장" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main onClick={() => go({ step: 'done' })}>{`${v.n}장 뽑기`}</Btn></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go({ step: 'pick', cut: 0 })}>다른 종이 맞추기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 복사해도 되는지 보기 ── */

/** 무엇인지 먼저 묻고, 책은 허락을, 신분증은 가릴 곳을 본다. 원본을 돌려줘야 끝난다. */
export function CopyAsk({ thumb = false }: P = {}) {
  type V = { step: 'what' | 'book' | 'no' | 'id' | 'copy' | 'glass' | 'done'; id: boolean; hide: boolean; back: string[] };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'what', id: false, hide: false, back: [] }), (s) => (({ book: { step: 'book' }, no: { step: 'no' }, id: { step: 'id', id: true }, hide: { step: 'copy', id: true, hide: true }, copy: { step: 'copy' }, glass: { step: 'glass', id: true, hide: true, back: ['원본을 손님에게 줬어요'] }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const BACK = ['원본을 손님에게 줬어요', '잘못 나온 종이도 줬어요'];
  const say = { what: '무엇을 복사할까요?', book: '복사해도 된다는 글이 있나요?', no: '이 책은 복사하지 않아요', id: '뒷자리까지 필요한가요?', copy: v.hide ? '가리고 복사해요' : '이제 복사해요', glass: '유리판을 열어 봐요', done: '원본까지 돌려줬어요' }[v.step];
  const sub = { what: '모든 손님에게 똑같이 물어요', book: '쪽수와 상관없이 책 앞뒤나 허락받은 글을 봐요', no: '책을 사거나 도서관에 물어보는 길을 알려 줘요', id: '받는 곳에서 달라고 한 만큼만 복사해요', copy: v.hide ? '칠한 곳은 종이로 덮어요' : v.id ? '받는 곳에서 뒷자리까지 달라고 했어요' : '한 장을 먼저 뽑아 봐요', glass: '원본을 두고 가기 쉬워요', done: '무엇을 복사했는지는 남기지 않아요' }[v.step];
  const book = v.step === 'book' || v.step === 'no', open = v.step === 'glass' || v.step === 'done', sheet = !(v.step === 'done' || v.back.includes(BACK[0]));
  return (
    <States demo={demo} thumb={thumb} more={{ book: '책', no: '복사 안 함', id: '신분증', hide: '가리고 복사', copy: '복사', glass: '유리판 보기', done: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="복사 부탁" title={say} sub={sub} big={v.step === 'no' || v.step === 'glass'} />
        <Off demo={demo} text="복사기는 그대로 쓸 수 있어요." />
        <Pic h={190} label={`${open ? '뚜껑을 연 복사기' : '복사기 유리판'}. ${v.step === 'what' ? '아직 비어 있어요' : !sheet ? '유리판이 비었어요' : book ? '책이 있어요' : v.id ? `신분증이 있어요${v.hide ? '. 뒷자리는 가렸어요' : ''}` : '종이가 있어요'}`}>
          {open && <path className="hw-pane" d="M70 62L96 6H324L350 62Z" />}
          <rect className="st-body" x="50" y={open ? 62 : 20} width="320" height={open ? 122 : 162} /><rect className="hw-pane" x="80" y={open ? 76 : 38} width="260" height={open ? 94 : 126} />
          {v.step === 'what' && <text className="gl-big" x="210" y="114" textAnchor="middle">?</text>}
          {sheet && book && <><path className="st-sheet" d="M110 56H208V146H110ZM212 56H310V146H212Z" /><path className="st-lines" d="M122 74H196M122 90H196M122 106H180M224 74H298M224 90H298M224 106H282" />{v.step === 'no' && <path className="st-cross" d="M176 66L244 136M244 66L176 136" />}</>}
          {sheet && v.id && <g transform={open ? 'translate(0 22)' : undefined}><rect className="st-sheet" x="136" y="60" width="148" height="86" rx="8" /><rect className="st-lines-box" x="148" y="72" width="34" height="42" /><path className="st-lines" d="M194 80H262M194 96H244" /><text className="dr-word" x="148" y="136">910000</text><rect className={v.hide ? 'st-hide' : 'st-ask'} x="220" y="121" width="54" height="18" /></g>}
          {sheet && !v.id && !book && v.step !== 'what' && <g transform={open ? 'translate(0 18)' : undefined}><rect className="st-sheet" x="150" y="50" width="120" height={open ? 90 : 102} /><path className="st-lines" d="M164 72H256M164 88H256M164 104H230" /></g>}
        </Pic>
        {!thumb && v.step === 'what' && <><Btn onClick={() => go({ step: 'copy', id: false, hide: false })}>내가 쓴 것</Btn><Btn onClick={() => go({ step: 'book', id: false })}>책이나 문제집</Btn><Btn onClick={() => go({ step: 'id', id: true })}>신분증</Btn></>}
        {!thumb && v.step === 'book' && <div className="gy-two"><Btn onClick={() => go({ step: 'copy' })}>있어요</Btn><Btn onClick={() => go({ step: 'no' })}>없거나 모르겠어요</Btn></div>}
        {!thumb && v.step === 'id' && <><Btn main onClick={() => go({ step: 'copy', hide: true })}>아니거나 몰라요. 가려요</Btn><Btn onClick={() => go({ step: 'copy', hide: false })}>필요하대요</Btn></>}
        {!thumb && v.step === 'copy' && <Btn main onClick={() => go({ step: 'glass', back: [] })}>복사했어요</Btn>}
        {!thumb && v.step === 'glass' && <><Ticks legend="돌려준 것" all={BACK} on={v.back} set={(back) => go({ back }, false)} /><Btn main off={v.back.length < BACK.length} onClick={() => go({ step: 'done' })}>끝내기</Btn></>}
        {!thumb && (v.step === 'no' || v.step === 'done') && <Btn onClick={() => go({ step: 'what', id: false, hide: false, back: [] })}>다음 부탁 받기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 볼펜 심 맞추기 ── */

export type Refill = { name: string; /** 길이와 굵기(mm) */ long: number; wide: number };
const REFILLS: Refill[] = [{ name: '짧은 금속 심', long: 67, wide: 2.4 }, { name: '굵은 금속 심', long: 98, wide: 6 }, { name: '긴 플라스틱 심', long: 107, wide: 3 }, { name: '젤 심', long: 110, wide: 6.1 }, { name: '젤 심, 다른 회사', long: 111, wide: 5.6 }];
const FITS = ['펜에 들어가요', '누르면 나와요', '종이에 써져요'];

/** 이름이 아니라 길이와 굵기로 찾고, 펜에 끼워 써 본 다음에만 준다. */
export function RefillMatch({ thumb = false, refills = REFILLS, long = 1, wide = 0.2 }: P & { refills?: Refill[]; /** 비슷하다고 보는 길이 차이 */ long?: number; /** 굵기 차이 */ wide?: number } = {}) {
  type V = { step: 'size' | 'try' | 'off' | 'pen' | 'done'; long: number; wide: number; pick: string; did: string[] };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'size', long: 107, wide: 3, pick: '', did: [] }), (s) => (({ two: { long: 110, wide: 5.8 }, none: { long: 90, wide: 3 }, try: { step: 'try', pick: '긴 플라스틱 심', did: [FITS[0]] }, off: { step: 'off', pick: '긴 플라스틱 심' }, pen: { step: 'pen' }, done: { step: 'done', pick: '긴 플라스틱 심', did: FITS } }) as Record<string, Partial<V>>)[s] ?? {});
  const near = refills.filter((r) => Math.abs(r.long - v.long) <= long + 1e-6 && Math.abs(r.wide - v.wide) <= wide + 0.101), left = FITS.length - v.did.length;
  const say = { size: near.length > 1 ? `${near.length}가지가 비슷해요` : near.length ? `${near[0].name}, 비슷해요` : '비슷한 심이 없어요', try: left ? `해 볼 것 ${left}가지` : '다 해 봤어요', off: '이 심은 안 맞아요', pen: '펜을 가져와서 끼워 봐요', done: `${v.pick}, 드려요` }[v.step];
  const sub = { size: near.length > 1 ? '눈으로는 가르지 못해요. 둘 다 끼워 봐요' : near.length ? '이름이 같아도 회사마다 달라요. 끼워 봐야 알아요' : '비슷한 것을 억지로 권하지 않아요', try: '사기 전에 손님 펜으로 해 봐요', off: '심을 자르거나 스프링을 늘리지 않아요', pen: '펜 모양만 보고 고르지 않아요', done: '펜에 끼워 써 봤어요' }[v.step];
  const x = 24, u = 3.1, w = Math.max(8, v.wide * 5), ask = v.step === 'pen';
  return (
    <States demo={demo} thumb={thumb} more={{ two: '둘이 비슷함', none: '없음', try: '끼워 보기', off: '안 맞음', pen: '헌 심이 없음', done: '찾았음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={v.pick ? v.pick : ask ? '볼펜 심 찾기' : `헌 심, 길이 ${v.long}mm, 굵기 ${v.wide}mm`} title={say} sub={sub} big={v.step === 'off' || (v.step === 'size' && !near.length)} />
        <Off demo={demo} text="받아 둔 심 표로 찾아요." />
        <Pic h={130} label={ask ? '아직 재지 못한 심' : `자 옆에 눕힌 심. 길이 ${v.long}mm, 굵기 ${v.wide}mm`}>
          <path className="st-refill" data-k={ask ? 'none' : v.step === 'off' ? 'off' : undefined} d={`M${x} ${48 - w / 2}H${x + v.long * u - 26}V${48 - w / 2 + 2}L${x + v.long * u} 46V50L${x + v.long * u - 26} ${48 + w / 2 - 2}V${48 + w / 2}H${x}Z`} />
          <path className="md-top" d={`M${x} 88H${x + 120 * u}`} />{Array.from({ length: 13 }, (_, i) => <path key={i} className="st-mark" d={`M${x + i * 10 * u} 88V${i % 5 ? 100 : 106}`} />)}{[0, 50, 100].map((n) => <text key={n} className="dr-word" x={x + n * u} y="124" textAnchor="middle">{n}</text>)}
          {!ask && <path className="hw-size" d={`M${x + v.long * u} 60V84`} />}
        </Pic>
        {!thumb && v.step === 'size' && <><Count name="길이" n={v.long} min={50} max={120} unit="mm" thumb={thumb} onSet={(n) => go({ long: n }, false)} /><Count name="굵기" n={v.wide} min={2} max={8} step={0.2} unit="mm" thumb={thumb} onSet={(n) => go({ wide: n }, false)} /><ul className="hw-rows" aria-label="비슷한 심">{near.map((r) => <li key={r.name}><p><b>{r.name}</b><b>{r.long}×{r.wide}mm</b></p><Btn onClick={() => go({ step: 'try', pick: r.name, did: [] })}>{`${r.name} 끼워 보기`}</Btn></li>)}</ul><Btn onClick={() => go({ step: 'pen' })}>헌 심이 없어요</Btn></>}
        {!thumb && v.step === 'try' && <><Ticks legend="해 볼 것" all={FITS} on={v.did} set={(did) => go({ did }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'done' })}>이 심으로 드리기</Btn><Btn onClick={() => go({ step: 'off' })}>안 되는 것이 있어요</Btn></>}
        {!thumb && ['off', 'pen', 'done'].includes(v.step) && <Btn main={v.step === 'off'} onClick={() => go({ step: 'size', pick: '', did: [] })}>{v.step === 'done' ? '다른 심 찾기' : '심 재기'}</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 코팅하기 ── */

const FEED = ['막힌 쪽이 앞이에요', '한 장만 넣어요', '기계가 데워졌어요'];

/** 되돌릴 수 없으니 종이부터 묻는다. 열로 찍은 종이와 하나뿐인 원본은 넣지 않는다. */
export function LaminateSheet({ thumb = false, edge = 3 }: P & { /** 종이 밖으로 남길 폭(mm) */ edge?: number } = {}) {
  type V = { step: 'what' | 'heat' | 'only' | 'edge' | 'feed' | 'jam' | 'done'; mm: number; did: string[]; copy: boolean };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'what', mm: 5, did: [], copy: false }), (s) => (({ heat: { step: 'heat' }, only: { step: 'only' }, edge: { step: 'edge' }, thin: { step: 'edge', mm: 1 }, feed: { step: 'feed', did: [FEED[0]] }, jam: { step: 'jam' }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const thin = v.mm < edge, left = FEED.length - v.did.length;
  const say = { what: '어떤 종이인가요?', heat: '이 종이는 넣지 않아요', only: '복사본을 코팅해요', edge: thin ? '큰 코팅지로 바꿔요' : `${v.mm}mm씩 남아요`, feed: left ? `넣기 전에 볼 것 ${left}가지` : '이제 넣어요', jam: '당기지 말고 꺼요', done: '코팅했어요' }[v.step];
  const sub = { what: '한 번 하면 되돌릴 수 없어요', heat: '열로 찍은 종이라 까맣게 돼요. 복사해서 하면 돼요', only: '하나뿐인 원본은 봉투에 넣어 둬요', edge: thin ? `남은 폭이 ${v.mm}mm예요. ${edge}mm는 있어야 붙어요` : '종이를 가운데에 놓아요', feed: '하나씩 보고 눌러요', jam: '식은 다음 설명서대로 꺼내요', done: v.copy ? '원본도 함께 돌려줘요' : '식을 때까지 판판한 곳에 둬요' }[v.step];
  const m = Math.max(3, v.mm * 4), no = v.step === 'heat' || v.step === 'only', start = { step: 'what' as const, mm: 5, did: [], copy: false };
  return (
    <States demo={demo} thumb={thumb} more={{ heat: '열로 찍은 종이', only: '하나뿐인 원본', edge: '여백 재기', thin: '여백 모자람', feed: '넣기 전', jam: '걸림', done: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over="코팅 부탁" title={say} sub={sub} big={no || v.step === 'jam' || (v.step === 'edge' && thin)} />
        <Off demo={demo} text="코팅은 그대로 할 수 있어요." />
        <Pic h={200} label={v.step === 'heat' ? '넣지 않을 영수증' : v.step === 'what' || no ? '아직 넣지 않은 종이' : `코팅지에 넣은 종이. 바깥으로 ${v.mm}mm씩 남아요`}>
          {v.step !== 'what' && !no && <><rect className="st-pouch" data-k={thin && v.step === 'edge' ? 'off' : undefined} x={110 - m} y={26 - Math.min(m, 24)} width={200 + m * 2} height={148 + Math.min(m, 24) * 2} /><path className="md-top" d={`M${110 - m} ${26 - Math.min(m, 24)}V${174 + Math.min(m, 24)}`} /></>}
          {v.step === 'heat' ? <path className="st-sheet" d="M150 14H270V176L258 166L246 176L234 166L222 176L210 166L198 176L186 166L174 176L162 166L150 176Z" /> : <rect className="st-sheet" x="110" y="26" width="200" height="148" />}{v.step === 'heat' && <path className="st-lines" d="M166 40H254M166 62H254M166 84H254M166 106H220M166 134H254" />}
          {v.step !== 'heat' && v.step !== 'what' && <path className="st-lines" d="M132 56H288M132 78H288M132 100H288M132 122H230" />}
          {v.step === 'what' && <text className="gl-big" x="210" y="112" textAnchor="middle">?</text>}{no && <path className="st-cross" d="M170 64L250 138M250 64L170 138" />}
          {v.step === 'feed' && <path className="hw-size" d="M72 100H26M40 86L24 100L40 114" />}
        </Pic>
        {!thumb && v.step === 'what' && <><Btn onClick={() => go({ step: 'edge', copy: false })}>인쇄하거나 그린 종이</Btn><Btn onClick={() => go({ step: 'heat' })}>영수증이나 번호표</Btn><Btn onClick={() => go({ step: 'only' })}>증서나 하나뿐인 사진</Btn></>}
        {!thumb && no && <><Btn main onClick={() => go({ step: 'edge', copy: true })}>복사본으로 하기</Btn><Btn onClick={() => go(start)}>안 하기로 했어요</Btn></>}
        {!thumb && v.step === 'edge' && <><Count name="종이 밖으로 남은 폭" n={v.mm} min={0} max={10} unit="mm" thumb={thumb} onSet={(mm) => go({ mm }, false)} /><Btn main off={thin} onClick={() => go({ step: 'feed', did: [] })}>종이를 넣었어요</Btn></>}
        {!thumb && v.step === 'feed' && <><Ticks legend="넣기 전에 볼 것" all={FEED} on={v.did} set={(did) => go({ did }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'done' })}>코팅하기</Btn><Btn onClick={() => go({ step: 'jam' })}>기계에 걸렸어요</Btn></>}
        {!thumb && v.step === 'jam' && <Btn onClick={() => go({ step: 'what' })}>꺼냈어요</Btn>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다른 종이 하기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 장난감 나이 보기 ── */

export type Toy = { name: string; /** 상자에 적힌 나이 */ from: number; /** 전지가 드는 장난감 */ cell?: boolean; /** 까닭 */ why?: string };
const TOY: Toy = { name: '불빛 블록', from: 3, cell: true, why: '작은 부품이 있어요' };

/** 선물 받을 아이가 아니라 함께 노는 가장 어린 아이로 본다. 삼켰다고 하면 묻기를 멈춘다. */
export function ToyAge({ thumb = false, toy = TOY }: P & { toy?: Toy } = {}) {
  type V = { step: 'mark' | 'nomark' | 'age' | 'cell' | 'loose' | 'sos' | 'done'; age: number };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'mark', age: 5 }), (s) => (({ nomark: { step: 'nomark' }, age: { step: 'age' }, young: { step: 'age', age: 1 }, cell: { step: 'cell' }, loose: { step: 'loose' }, sos: { step: 'sos' }, done: { step: 'done' } }) as Record<string, Partial<V>>)[s] ?? {});
  const young = v.age < toy.from, seen = v.step !== 'mark' && v.step !== 'nomark';
  const say = { mark: 'KC 표시와 나이가 적혀 있나요?', nomark: '팔지 않고 따로 둬요', age: young ? '다른 장난감을 보여 줘요' : `${v.age}살, 적힌 나이가 돼요`, cell: '전지 칸이 나사로 잠겨 있나요?', loose: '팔지 않고 따로 둬요', sos: '119에 바로 걸어요', done: '볼 것을 다 봤어요' }[v.step];
  const sub = { mark: '상자 바닥이나 옆을 봐요', nomark: '표시가 없으면 어디서 만들었는지 알 수 없어요', age: young ? `${toy.from}살부터라고 적혀 있어요. ${toy.why ?? ''}` : '함께 노는 가장 어린 아이의 나이예요', cell: '손가락으로 열어 봐요', loose: '아이가 열어 전지를 삼킬 수 있어요', sos: '토하게 하지 않고, 아픈지 기다리지 않아요', done: `적힌 나이 ${toy.from}살, 가장 어린 아이 ${v.age}살${toy.cell ? '. 전지 칸도 봤어요' : ''}` }[v.step];
  const top = 10, X = (n: number) => 30 + (Math.min(n, top) / top) * 360;
  return (
    <States demo={demo} thumb={thumb} more={{ nomark: '표시 없음', age: '나이 됨', young: '더 어림', cell: '전지 칸', loose: '헐거움', sos: '삼켰대요', done: '다 봤음' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={toy.name} title={say} sub={sub} big={['nomark', 'loose', 'sos'].includes(v.step) || (v.step === 'age' && young)} />
        <Off demo={demo} text="전화와 차례는 그대로 할 수 있어요." />
        {v.step !== 'sos' && <Pic h={150} label={seen ? `나이 줄. ${toy.from}살부터 놀 수 있고 가장 어린 아이는 ${v.age}살` : '아직 나이를 보지 못한 줄'}>
          <rect className="st-line" data-k="none" x="30" y="76" width="360" height="22" />{seen && <rect className="st-line" x={X(toy.from)} y="76" width={390 - X(toy.from)} height="22" />}
          {seen && <path className="md-top" d={`M${X(toy.from)} 64V110`} />}{seen && <text className="dr-word" x={X(toy.from)} y="134" textAnchor="middle">{toy.from}살부터</text>}
          {seen && v.step !== 'loose' && <g className="st-kid" data-k={young ? 'off' : undefined} transform={`translate(${X(v.age)} 0)`}><circle cx="0" cy="22" r="13" /><path d="M-16 66Q0 26 16 66Z" /></g>}
          {!seen && <text className="gl-big" x="210" y="54" textAnchor="middle">?</text>}
        </Pic>}
        {!thumb && v.step === 'mark' && <><div className="gy-two"><Btn onClick={() => go({ step: 'age' })}>둘 다 있어요</Btn><Btn onClick={() => go({ step: 'nomark' })}>없어요</Btn></div></>}
        {!thumb && v.step === 'age' && <><Count name="가장 어린 아이" n={v.age} min={0} max={12} unit="살" thumb={thumb} onSet={(age) => go({ age }, false)} />{young ? <Btn main onClick={() => go({ step: 'mark' })}>다른 장난감 보기</Btn> : <Btn main onClick={() => go({ step: toy.cell ? 'cell' : 'done' })}>이 나이로 보기</Btn>}</>}
        {!thumb && v.step === 'cell' && <div className="gy-two"><Btn onClick={() => go({ step: 'done' })}>나사로 잠겨 있어요</Btn><Btn onClick={() => go({ step: 'loose' })}>손으로 열려요</Btn></div>}
        {!thumb && v.step === 'sos' && <><Call no="119" thumb={thumb} /><Line icon="info">삼킨 것과 같은 전지나 상자를 가져가게 해요</Line></>}
        {!thumb && ['nomark', 'loose', 'done', 'sos'].includes(v.step) && <Btn onClick={() => go({ step: 'mark' })}>{v.step === 'sos' ? '걸었어요' : '다른 장난감 보기'}</Btn>}
        {!thumb && v.step !== 'sos' && <Btn onClick={() => go({ step: 'sos' })}>아이가 전지나 부품을 삼켰대요</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 제본 링 고르기 ── */

export type Ring = { mm: number; /** 들어가는 장수 */ fits: number };
const RINGS: Ring[] = [{ mm: 6, fits: 30 }, { mm: 10, fits: 75 }, { mm: 16, fits: 135 }, { mm: 25, fits: 220 }, { mm: 50, fits: 440 }];
const ORDER = ['첫 장이 맨 위에 있어요', '쪽 번호가 이어져요', '묶는 쪽이 왼쪽이에요'];

/** 장수로 링을 고르고, 차례를 다 본 다음에만 뚫는다. */
export function BindPage({ thumb = false, rings = RINGS, punch = 20 }: P & { rings?: Ring[]; /** 한 번에 뚫을 장수 */ punch?: number } = {}) {
  type V = { step: 'count' | 'order' | 'punch' | 'turn' | 'wrong' | 'done'; n: number; did: string[]; hit: number };
  const { v, go, demo, title } = useDesk<V>(() => ({ step: 'count', n: 60, did: [], hit: 0 }), (s) => (({ many: { n: 460 }, order: { step: 'order', did: [ORDER[0]] }, punch: { step: 'punch', did: ORDER, hit: 1 }, turn: { step: 'turn', did: ORDER, hit: 3 }, wrong: { step: 'wrong' }, done: { step: 'done', did: ORDER, hit: 3 } }) as Record<string, Partial<V>>)[s] ?? {});
  const ring = rings.find((r) => r.fits >= v.n), last = rings[rings.length - 1], turns = Math.ceil(v.n / punch), left = ORDER.length - v.did.length, books = Math.ceil(v.n / last.fits);
  const say = { count: ring ? `${ring.mm}mm 링이 맞아요` : `${books}권으로 나눠요`, order: left ? `뚫기 전에 볼 것 ${left}가지` : '이제 뚫어도 돼요', punch: `${turns}묶음 가운데 ${v.hit}묶음 뚫었어요`, turn: '처음부터 끝까지 넘겨 봐요', wrong: '손님에게 먼저 말해요', done: '다 묶었어요' }[v.step];
  const sub = { count: ring ? `${v.n}장. 이 링에는 ${ring.fits}장까지 들어가요` : `가장 큰 링도 ${last.fits}장까지예요`, order: '구멍은 되돌릴 수 없어요', punch: `한 번에 ${punch}장까지만 넣어요`, turn: '걸리거나 빠진 장이 없는지 봐요', wrong: '숨기지 않고 다시 뽑을지 물어요', done: `${v.n}장, ${ring?.mm ?? last.mm}mm 링이에요` }[v.step];
  const big = (ring ?? last).mm, k = 84 / big, th = Math.min(v.n * 0.1 * k, 92), start = { step: 'count' as const, did: [], hit: 0 };
  return (
    <States demo={demo} thumb={thumb} more={{ many: '너무 많음', order: '차례 보기', punch: '뚫는 중', turn: '넘겨 보기', wrong: '잘못 뚫음', done: '끝남' }} show={{ offline: null }}>
      <div className="wc ai">
        <Head at={title} over={`${v.n}장 묶기`} title={say} sub={sub} big={!ring || v.step === 'wrong'} />
        <Off demo={demo} text="받아 둔 링 표로 골라요." />
        <Pic h={130} label={`옆에서 본 책과 링. ${v.n}장, 링 ${(ring ?? last).mm}mm${ring ? '' : '에 다 안 들어가요'}`}>
          <rect className="st-sheet" x="90" y={108 - th} width="250" height={th} />
          <circle className="st-ring" data-k={ring ? undefined : 'off'} cx="104" cy={108 - th / 2} r="42" /><text className="dr-word" x="215" y={114 - th / 2} textAnchor="middle">{`링 ${big}mm`}</text>
          <path className="md-top" d="M20 112H400" />
        </Pic>
        {!thumb && v.step === 'count' && <><Count name="종이" n={v.n} min={10} max={600} step={10} unit="장" thumb={thumb} onSet={(n) => go({ n }, false)} /><Btn main off={!ring} onClick={() => go({ step: 'order', did: [] })}>이 링으로 하기</Btn>{!ring && <Btn onClick={() => go({ n: Math.ceil(v.n / books / 10) * 10 })}>{`첫 권 ${Math.ceil(v.n / books / 10) * 10}장부터 하기`}</Btn>}</>}
        {!thumb && v.step === 'order' && <><Ticks legend="뚫기 전에 볼 것" all={ORDER} on={v.did} set={(did) => go({ did }, false)} /><Btn main off={left > 0} onClick={() => go({ step: 'punch', hit: 0 })}>뚫기 시작하기</Btn></>}
        {!thumb && v.step === 'punch' && <>{turns <= 12 && <p className="md-tries" aria-hidden="true">{Array.from({ length: turns }, (_, i) => <i key={i} data-on={i < v.hit ? '' : undefined} />)}</p>}<Btn main onClick={() => go(v.hit + 1 < turns ? { hit: v.hit + 1 } : { hit: turns, step: 'turn' }, v.hit + 1 >= turns)}>한 묶음 뚫었어요</Btn><Btn onClick={() => go({ step: 'wrong' })}>잘못 뚫었어요</Btn></>}
        {!thumb && v.step === 'turn' && <><Btn main onClick={() => go({ step: 'done' })}>잘 넘어가요</Btn><Btn onClick={() => go({ step: 'wrong' })}>차례가 틀렸어요</Btn></>}
        {!thumb && v.step === 'wrong' && <Btn main onClick={() => go(start)}>다시 뽑아서 하기</Btn>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go(start)}>다른 책 묶기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}

/* ── 도장 글자 확인 ── */

/** 손님이 글자를 하나씩 읽어야 새긴다. 찍힌 모양을 크게, 새긴 모양은 작게 보인다. */
export function StampText({ thumb = false, name = '한소담', min = 7, max = 30 }: P & { /** 새길 글자 */ name?: string; /** 신고할 도장의 크기(mm) */ min?: number; max?: number } = {}) {
  type V = { step: 'use' | 'size' | 'read' | 'fix' | 'done'; seal: boolean; mat: string; mm: number; text: string; ok: number };
  const { v, go, demo: d0, send, title } = useDesk<V>(() => ({ step: 'use', seal: false, mat: '나무', mm: 15, text: name, ok: 0 }), (s) => (({ size: { step: 'size', seal: true }, big: { step: 'size', seal: true, mm: 32 }, rubber: { step: 'size', seal: true, mat: '고무' }, read: { step: 'read', ok: 1 }, fix: { step: 'fix', text: '한소당' }, failed: { step: 'read', ok: name.length }, done: { step: 'done', ok: name.length } }) as Record<string, Partial<V>>)[s] ?? {});
  const demo = keep(d0), rubber = v.mat === '고무', ch = [...v.text], left = ch.length - v.ok, off = v.mm < min || v.mm > max;
  const say = { use: '어디에 쓸 도장인가요?', size: rubber ? '고무로는 신고할 수 없어요' : off ? '이 크기로는 신고할 수 없어요' : `${v.mm}mm, 신고할 수 있는 크기예요`, read: left ? '손님이 하나씩 읽어 주세요' : '이대로 새길까요?', fix: '글자를 고쳐요', done: '종이에 찍어 보여 줘요' }[v.step];
  const sub = { use: '신고할 도장은 크기와 재료가 정해져 있어요', size: rubber ? '눌리면 모양이 바뀌어요. 나무나 돌로 골라요' : `가로와 세로가 ${min}mm부터 ${max}mm까지예요`, read: left ? `${ch.length}글자 가운데 ${v.ok}글자 읽었어요` : '새기면 고칠 수 없어요', fix: '고치면 처음부터 다시 읽어요', done: '새긴 이름은 가게에 남기지 않아요' }[v.step];
  const word = v.step === 'read' || v.step === 'done' || v.step === 'fix', fs = Math.min(56, 128 / Math.max(ch.length, 1));
  return (
    <States demo={d0} thumb={thumb} more={{ size: '신고할 도장', big: '크기가 넘음', rubber: '고무', read: '읽는 중', fix: '글자 고치기', done: '새겼음' }} show={{ offline: null, failed: null }}>
      <div className="wc ai">
        <Head at={title} over={v.seal ? '신고할 도장' : '도장 새기기'} title={say} sub={sub} big={v.step === 'size' && (off || rubber)} />
        <Off demo={d0} text="글자는 볼 수 있어요. 새기라는 말은 이어지면 보내요." />
        <Pic h={190} label={word ? `찍힌 모양 ${v.text}. 새긴 모양은 뒤집혀 있어요` : `도장 크기 ${v.mm}mm`}>
          <circle className="st-seal" data-k={v.step === 'size' && (off || rubber) ? 'off' : undefined} cx="140" cy="86" r={word ? 78 : Math.max(16, v.mm * 2.4)} />
          {word && ch.map((c, i) => <text key={i} className="st-letter" data-k={v.step === 'read' && i === v.ok ? 'now' : undefined} style={{ fontSize: fs }} x={140 + (i - (ch.length - 1) / 2) * fs} y={86 + fs * 0.36} textAnchor="middle">{c}</text>)}
          {word && <g transform="translate(330 86) scale(-1 1)"><circle className="st-carve" cx="0" cy="0" r="42" /><text className="st-flip" x="0" y="8" textAnchor="middle" style={{ fontSize: fs * 0.5 }}>{v.text}</text></g>}
          <text className="dr-word" x="140" y="184" textAnchor="middle">{word ? '찍힌 모양' : `${v.mm}mm`}</text>{word && <text className="dr-word" x="330" y="184" textAnchor="middle">새긴 모양</text>}
        </Pic>
        {!thumb && v.step === 'use' && <><Btn onClick={() => go({ step: 'size', seal: true })}>주민센터에 신고할 도장</Btn><Btn onClick={() => go({ step: 'read', seal: false, mat: '나무', ok: 0 })}>이름 도장</Btn><Btn onClick={() => go({ step: 'read', seal: false, mat: '고무', ok: 0 })}>가게에서 쓸 고무도장</Btn></>}
        {!thumb && v.step === 'size' && <><Count name="크기" n={v.mm} min={5} max={40} unit="mm" thumb={thumb} onSet={(mm) => go({ mm }, false)} /><Chips legend="재료" all={['나무', '돌', '고무']} on={[v.mat]} onPick={(mat) => go({ mat }, false)} /><Btn main off={off || rubber} onClick={() => go({ step: 'read', ok: 0 })}>글자 보기</Btn></>}
        {!thumb && v.step === 'read' && left > 0 && <><Btn main onClick={() => go({ ok: v.ok + 1 }, left === 1)}>{`읽었어요: ${ch[v.ok]}`}</Btn><Btn onClick={() => go({ step: 'fix' })}>글자가 달라요</Btn></>}
        {!thumb && v.step === 'read' && left === 0 && <><Fail on={send.failed}>새기라는 말이 안 갔어요. 읽은 것은 그대로 있어요</Fail><Go send={send} demo={demo} label="새기기" busy="보내는 중" again="다시 보내기" onGo={() => send.go(() => go({ step: 'done' }))} /><Btn onClick={() => go({ step: 'fix' })}>글자가 달라요</Btn></>}
        {!thumb && v.step === 'fix' && <><Field label="새길 글자" value={v.text} onChange={(t) => go({ text: t.slice(0, 6) }, false)} short /><Btn main off={!v.text.trim()} onClick={() => go({ step: 'read', ok: 0, text: v.text.trim() })}>처음부터 다시 읽기</Btn></>}
        {!thumb && v.step === 'done' && <Btn onClick={() => go({ step: 'use', text: name, ok: 0, seal: false, mat: '나무' })}>다음 도장 새기기</Btn>}
        <Hush thumb={thumb}>{`${say}. ${sub}`}</Hush>
      </div>
    </States>
  );
}
