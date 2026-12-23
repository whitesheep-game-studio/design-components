import { useId, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import { useOverlay } from '../a11y';
import { josa } from './josa';
import './common.css';
import './basics.css';

/*
 * 버튼·입력·목록·대화상자처럼 어느 앱에나 들어가는 기본 부품.
 * 모양과 치수는 common.css 의 --wc-* 를 따르므로 플랫폼마다 높이와 모서리가 저절로 바뀐다.
 */

type P = { thumb?: boolean };

/* ── 버튼 ── */

/** 한 묶음에 채운 버튼은 하나. 저장하는 동안에는 크기를 바꾸지 않고 다시 눌리지 않게 한다. */
export function Buttons({ thumb = false }: P = {}) {
  const [step, setStep] = useState<'idle' | 'busy' | 'done'>('idle');
  const save = () => {
    if (step === 'busy') return;
    setStep('busy');
    setTimeout(() => setStep('done'), 900);
  };
  return (
    <div className="wc">
      <div className="wc-row">
        <button className="wc-btn is-filled bs-save" aria-disabled={step === 'busy' || undefined} onClick={save}>
          <span data-hide={step === 'busy' || undefined}>저장</span>
          {step === 'busy' && <i className="bs-spin" aria-hidden="true" />}
        </button>
        <button className="wc-btn is-tonal" onClick={() => setStep('idle')}>
          <Icon name="refresh" size={18} />
          처음으로
        </button>
        <button className="wc-btn is-outline">미리 보기</button>
        <button className="wc-btn is-text">취소</button>
      </div>
      <div className="wc-row">
        <button className="wc-btn is-danger">
          <Icon name="delete" size={18} />
          삭제
        </button>
        <button className="wc-btn is-filled" disabled>
          보내기
        </button>
        <span className="wc-muted">받는 사람을 고르면 보낼 수 있어요.</span>
      </div>
      {!thumb && (
        <span className="wc-muted" role="status">
          {{ idle: '', busy: '저장하고 있어요.', done: '저장했어요.' }[step]}
        </span>
      )}
    </div>
  );
}

/* ── 고르기 ── */

/** 항목이 다섯 개 안팎이고 고른 값만 보이면 될 때. 두세 개면 라디오가 빠르다. */
export function SelectField() {
  const id = useId();
  const [kind, setKind] = useState('게임');
  return (
    <div className="wc">
      <div className="wc-field bs-narrow">
        <label htmlFor={id}>문의 종류</label>
        <select id={id} className="ws-select" value={kind} aria-describedby={`${id}h`} onChange={(e) => setKind(e.target.value)}>
          <option>게임</option>
          <option>학습 앱</option>
          <option>결제와 환불</option>
          <option>기타</option>
        </select>
        <span id={`${id}h`} className="wc-muted">
          {kind === '결제와 환불' ? '영수증 번호가 있으면 더 빨리 확인해요.' : '보통 하루 안에 답해요.'}
        </span>
      </div>
    </div>
  );
}

const WORDS = ['나무', '물', '불', '바람'];

/** 고른 값이 버튼에 그대로 보인다. 고르는 즉시 바뀌고 적용 버튼은 없다. */
export function PopupButton() {
  const id = useId();
  const [order, setOrder] = useState('가나다순');
  const list = [...WORDS].sort((a, b) => a.localeCompare(b, 'ko') * (order === '거꾸로' ? -1 : 1));
  if (order === '넣은 순서') list.splice(0, list.length, ...WORDS);
  return (
    <div className="wc">
      <div className="wc-row bs-between">
        <h3 className="wc-title">단어 {WORDS.length}개</h3>
        <span className="bs-inline">
          <label htmlFor={id}>정렬</label>
          <select id={id} className="ws-select" value={order} onChange={(e) => setOrder(e.target.value)}>
            <option>가나다순</option>
            <option>거꾸로</option>
            <option>넣은 순서</option>
          </select>
        </span>
      </div>
      <ul className="wc-card is-list" aria-label={`단어, ${order}`}>
        {list.map((w) => (
          <li key={w} className="wc-line">
            {w}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── 글 쓰기 ── */

/** 이름표는 늘 보이고, 틀리면 까닭과 고치는 법을 칸 아래에 적는다. */
export function TextField({ thumb = false }: P = {}) {
  const id = useId();
  const [name, setName] = useState('오늘의 한자');
  const [left, setLeft] = useState(false);
  const used = name.trim() === '기초 한자';
  const error = left && !name.trim() ? '이름을 써 주세요.' : used ? '같은 이름이 있어요. 다른 이름을 써 주세요.' : name.length > 20 ? `${name.length - 20}자 줄여 주세요.` : '';
  return (
    <div className="wc">
      <div className="wc-field">
        <label htmlFor={id}>단어장 이름</label>
        <span className="wc-affix">
          <input id={id} className="wc-input" value={name} aria-invalid={!!error} aria-describedby={`${id}e ${id}n`} onBlur={() => setLeft(true)} onChange={(e) => setName(e.target.value)} />
          {name && (
            <button className="wc-icon-btn" aria-label="이름 지우기" onClick={() => (setName(''), document.getElementById(id)?.focus())}>
              <Icon name="close" size={20} />
            </button>
          )}
        </span>
        <span className="wc-row bs-between bs-under">
          <span id={`${id}e`} className={error ? 'wc-error' : 'wc-muted'} role="status">
            {error && <Icon name="error" size={16} />}
            {error || '친구에게도 이 이름으로 보여요.'}
          </span>
          <span id={`${id}n`} className="wc-muted">
            {name.length} / 20
          </span>
        </span>
      </div>
      <div className="wc-field">
        <label htmlFor={`${id}r`}>단어장 번호</label>
        <input id={`${id}r`} className="wc-input is-fixed" readOnly value="KJ-0128" aria-describedby={`${id}rh`} />
        <span id={`${id}rh`} className="wc-muted">
          만들 때 정해져서 고칠 수 없어요.
        </span>
      </div>
      {!thumb && (
        <div className="wc-field is-off">
          <label htmlFor={`${id}d`}>함께 쓰는 사람</label>
          <input id={`${id}d`} className="wc-input" disabled value="" placeholder="먼저 단어장을 만들어 주세요" readOnly />
        </div>
      )}
    </div>
  );
}

/** 찾은 말은 새것부터 다섯 개만 남긴다. 하나씩 지우거나 모두 지울 수 있다. */
export function RecentSearch() {
  const id = useId();
  const [word, setWord] = useState('');
  const [list, setList] = useState(['山', '바다', '물 수']);
  const [say, setSay] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const find = (w: string) => {
    const t = w.trim();
    if (!t) return input.current?.focus();
    setWord(t);
    setList([t, ...list.filter((x) => x !== t)].slice(0, 5));
    setSay(`${josa(`"${t}"`, '을/를')} 찾았어요.`);
  };
  return (
    <div className="wc">
      <form role="search" className="bs-find" onSubmit={(e) => (e.preventDefault(), find(word))}>
        <div className="wc-search">
          <Icon name="search" />
          <input ref={input} type="search" aria-label="한자나 뜻" placeholder="한자나 뜻으로 찾기" value={word} onChange={(e) => setWord(e.target.value)} />
        </div>
        <button className="wc-btn is-filled">찾기</button>
      </form>
      <section aria-labelledby={id}>
        <div className="wc-row bs-between">
          <h3 id={id} className="wc-title">
            최근에 찾은 말
          </h3>
          {list.length > 0 && (
            <button className="wc-btn is-text" onClick={() => (setList([]), setSay('찾은 말을 모두 지웠어요.'), input.current?.focus())}>
              모두 지우기
            </button>
          )}
        </div>
        {list.length ? (
          <ul className="wc-card is-list">
            {list.map((w) => (
              <li key={w} className="wc-line bs-recent">
                <button className="bs-row-btn" onClick={() => find(w)}>
                  <Icon name="history" size={20} />
                  {w}
                </button>
                <button className="wc-icon-btn" aria-label={`${w} 지우기`} onClick={() => (setList(list.filter((x) => x !== w)), setSay(`${josa(`"${w}"`, '을/를')} 지웠어요.`), input.current?.focus())}>
                  <Icon name="close" size={18} />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="wc-muted bs-none">아직 찾은 말이 없어요.</p>
        )}
      </section>
      <span className="wc-visually-hidden" role="status">
        {say}
      </span>
    </div>
  );
}

/* ── 펼치기와 목록 ── */

/** 꼭 읽지 않아도 되는 설명 하나를 접어 둔다. 여러 개면 Accordion 을 쓴다. */
export function Disclosure({ thumb = false }: P = {}) {
  const id = useId();
  const [open, setOpen] = useState(thumb);
  return (
    <div className="wc">
      <div className="wc-card bs-fold">
        <p>
          <strong>칸지결</strong>은 Android와 iOS에서 쓸 수 있어요.
        </p>
        <button className="wc-btn is-text" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} size={20} />
          지원하는 언어
        </button>
        <div id={id} hidden={!open}>
          <p>한국어, 일본어, 영어로 볼 수 있어요. 언어는 설정에서 언제든 바꿔요.</p>
        </div>
      </div>
    </div>
  );
}

const FACTS: [string, string][] = [
  ['서비스', '칸지결'],
  ['분류', '교육'],
  ['지원 환경', 'Android 9 이상, iOS 16 이상'],
  ['학습 기록', '기기에 저장하고, 계정을 이으면 다른 기기에서도 이어서 볼 수 있어요.'],
];

/** 이름과 값을 짝지어 읽는 목록. 여러 건을 견주면 표를 쓴다. */
export function StructuredList() {
  return (
    <div className="wc">
      <dl className="wc-card is-list bs-facts">
        {FACTS.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const CARDS = [
  ['山', '메 산', '산과 관련된 글자에 써요.'],
  ['川', '내 천', '흐르는 물을 그렸어요.'],
  ['水', '물 수', '부수로 쓰면 氵 모양이에요.'],
  ['火', '불 화', '부수로 쓰면 灬 모양이에요.'],
];

/** 그림이나 큰 글자를 견줄 때 두 칸으로 놓는다. 누르면 그 자리에서 뜻이 나온다. */
export function CardGrid({ thumb = false }: P = {}) {
  const [on, setOn] = useState<string[]>(thumb ? ['川'] : []);
  return (
    <div className="wc">
      <h3 className="wc-title">8급 한자</h3>
      <ul className="bs-grid">
        {CARDS.map(([word, read, tip]) => {
          const open = on.includes(word);
          return (
            <li key={word}>
              <button className="wc-card" aria-pressed={open} aria-label={open ? `${word}, ${read}. ${tip}` : `${word}, 뜻 보기`} onClick={() => setOn(open ? on.filter((x) => x !== word) : [...on, word])}>
                <span lang="zh-Hant" data-small={open || undefined}>
                  {word}
                </span>
                {open && (
                  <>
                    <b>{read}</b>
                    <small>{tip}</small>
                  </>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="wc-muted">{on.length ? `${on.length}개 뜻을 보고 있어요.` : '카드를 누르면 뜻이 나와요.'}</p>
    </div>
  );
}

const MINE = [
  { id: 'sea', word: '海', read: '바다 해' },
  { id: 'wind', word: '風', read: '바람 풍' },
  { id: 'flower', word: '花', read: '꽃 화' },
];

/** 밀어서 여는 동작은 숨어 있으므로 같은 일을 하는 버튼을 늘 함께 둔다. */
export function SwipeAction({ thumb = false }: P = {}) {
  const [list, setList] = useState(MINE);
  const [open, setOpen] = useState(thumb ? 'wind' : '');
  const [gone, setGone] = useState<{ item: (typeof MINE)[number]; at: number } | null>(null);
  const from = useRef(0);
  const title = useRef<HTMLHeadingElement>(null);
  const up = (id: string) => (e: PointerEvent) => {
    const d = from.current - e.clientX;
    if (Math.abs(d) > 48) setOpen(d > 0 ? id : '');
  };
  const remove = (i: number) => {
    setGone({ item: list[i], at: i });
    setList(list.filter((_, j) => j !== i));
    setOpen('');
    title.current?.focus();
  };
  return (
    <div className="wc">
      <h3 className="wc-title" ref={title} tabIndex={-1}>
        저장한 한자 {list.length}개
      </h3>
      <ul className="wc-card is-list">
        {list.map((x, i) => (
          <li key={x.id} className="bs-swipe" data-open={open === x.id || undefined} onPointerDown={(e) => (from.current = e.clientX)} onPointerUp={up(x.id)}>
            <div>
              <span lang="zh-Hant">{x.word}</span>
              <span>{x.read}</span>
              <button className="wc-icon-btn" aria-label={`${x.word} 할 일`} aria-expanded={open === x.id} onClick={() => setOpen(open === x.id ? '' : x.id)}>
                <Icon name="more_horiz" size={22} />
              </button>
            </div>
            {open === x.id && (
              <button className="bs-remove" aria-label={`${x.word} 삭제`} onClick={() => remove(i)}>
                <Icon name="delete" size={22} />
                삭제
              </button>
            )}
          </li>
        ))}
        {!list.length && <li className="wc-line wc-muted">저장한 한자가 없어요.</li>}
      </ul>
      <div className="bs-undo" role="status">
        {gone && (
          <>
            <span>{josa(gone.item.read, '을/를')} 지웠어요.</span>
            <button
              className="wc-btn is-text"
              onClick={() => {
                setList([...list.slice(0, gone.at), gone.item, ...list.slice(gone.at)]);
                setGone(null);
              }}
            >
              되돌리기
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ── 설정 ── */

/** 설정 하나를 한 장에. 아이콘, 이름과 설명, 오른쪽 조작. 바꾸면 바로 적용된다. */
export function SettingsCard() {
  const id = useId();
  const [auto, setAuto] = useState(true);
  const [every, setEvery] = useState('1분');
  return (
    <div className="wc">
      <h3 className="wc-title">저장</h3>
      <div className="wc-card bs-set">
        <Icon name="save" size={22} />
        <span>
          <b id={`${id}a`}>자동 저장</b>
          <small id={`${id}h`}>{auto ? '바뀐 내용을 저절로 저장해요.' : '직접 저장할 때만 남아요.'}</small>
        </span>
        <button role="switch" className="wc-switch" aria-checked={auto} aria-labelledby={`${id}a`} aria-describedby={`${id}h`} onClick={() => setAuto(!auto)}>
          <span aria-hidden="true" />
        </button>
      </div>
      <div className="wc-card bs-set" data-off={!auto || undefined}>
        <Icon name="schedule" size={22} />
        <span>
          <label htmlFor={`${id}e`}>
            <b>저장 간격</b>
          </label>
          <small>{auto ? '짧을수록 배터리를 더 써요.' : '자동 저장을 켜면 고를 수 있어요.'}</small>
        </span>
        <select id={`${id}e`} className="ws-select" value={every} disabled={!auto} onChange={(e) => setEvery(e.target.value)}>
          {['30초', '1분', '5분'].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <button className="wc-card bs-set">
        <Icon name="folder_open" size={22} />
        <span>
          <b>저장 위치</b>
          <small>문서 › 칸지결</small>
        </span>
        <Icon name="chevron_right" size={20} />
      </button>
    </div>
  );
}

/** macOS 설정 창. 갈래는 위 도구 막대에서 고르고, 바꾸는 즉시 적용되므로 확인 버튼이 없다. */
export function Preferences() {
  const id = useId();
  const [tab, setTab] = useState('일반');
  const [size, setSize] = useState(32);
  const [bold, setBold] = useState(false);
  const [sound, setSound] = useState(true);
  const tabs: [string, IconName][] = [
    ['일반', 'settings'],
    ['소리', 'volume_up'],
  ];
  return (
    <div className="wc bs-pref">
      <div className="bs-pref-tabs" role="group" aria-label="설정 갈래">
        {tabs.map(([t, icon]) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
            <Icon name={icon} size={24} filled={tab === t} />
            {t}
          </button>
        ))}
      </div>
      {tab === '일반' ? (
        <div className="bs-form">
          <label htmlFor={id}>글자 크기:</label>
          <span className="wc-row">
            <input id={id} type="range" min={18} max={56} value={size} aria-valuetext={`${size}포인트`} onChange={(e) => setSize(Number(e.target.value))} />
            {size}pt
          </span>
          <span>글자 모양:</span>
          <label className="bs-inline">
            <input type="checkbox" checked={bold} onChange={() => setBold(!bold)} />
            굵게
          </label>
          <span>보기:</span>
          <span className="bs-sample" lang="zh-Hant" style={{ fontSize: size, fontWeight: bold ? 700 : 400 }}>
            水
          </span>
        </div>
      ) : (
        <div className="bs-form">
          <span>읽어 주기:</span>
          <label className="bs-inline">
            <input type="checkbox" checked={sound} onChange={() => setSound(!sound)} />
            카드를 넘길 때 소리 내어 읽기
          </label>
        </div>
      )}
    </div>
  );
}

/* ── 대화상자 ── */

type Choice = { label: string; kind?: 'main' | 'danger' | 'plain'; done: string };
export type DialogProps = P & { opener: string; title: string; text: string; choices: Choice[]; cancel?: string; alert?: boolean };

/** 하던 일을 멈추고 꼭 답을 받아야 할 때만 쓴다. 버튼 이름은 "확인"이 아니라 할 일로 쓴다. */
export function Dialog({ thumb = false, opener, title, text, choices, cancel = '취소', alert = false }: DialogProps) {
  const id = useId();
  const [open, setOpen] = useState(thumb);
  const [say, setSay] = useState('');
  // 지우는 일은 실수로 누르지 않게 취소에, 그 밖에는 주 동작에 먼저 초점을 둔다.
  const risky = choices.some((c) => c.kind === 'danger');
  const box = useOverlay<HTMLDivElement>(open && !thumb, () => setOpen(false), { initialFocus: risky ? '[data-no]' : '[data-main]' });
  const pick = (c: Choice) => {
    setOpen(false);
    setSay(c.done);
  };
  return (
    <div className="wc bs-stage">
      <button className={`wc-btn ${risky ? 'is-danger' : 'is-tonal'}`} onClick={() => (setSay(''), setOpen(true))}>
        {opener}
      </button>
      <span className="wc-muted" role="status">
        {say}
      </span>
      {open && (
        <div className="bs-veil">
          <div ref={box.ref} onKeyDown={box.onKeyDown} className="bs-dialog" role={alert ? 'alertdialog' : 'dialog'} aria-modal="true" aria-labelledby={`${id}t`} aria-describedby={`${id}d`}>
            <h3 id={`${id}t`}>{title}</h3>
            <p id={`${id}d`}>{text}</p>
            <div className="bs-choices">
              <button className="wc-btn is-text" data-no="" onClick={() => setOpen(false)}>
                {cancel}
              </button>
              {choices.map((c) => (
                <button key={c.label} className={`wc-btn ${c.kind === 'danger' ? 'is-danger' : c.kind === 'plain' ? 'is-outline' : 'is-filled'}`} data-main={!c.kind || c.kind === 'main' ? '' : undefined} onClick={() => pick(c)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const ACTS: { label: string; icon: IconName; done: string; danger?: boolean }[] = [
  { label: '이름 바꾸기', icon: 'edit', done: '이름을 고치는 화면으로 가요.' },
  { label: '복제', icon: 'content_copy', done: '단어장을 복제했어요.' },
  { label: '보관', icon: 'archive', done: '단어장을 보관했어요.' },
  { label: '삭제', icon: 'delete', done: '삭제하기 전에 한 번 더 물어봐요.', danger: true },
];

/** 지금 보는 것에 할 수 있는 일을 아래에서 띄운다. 지우는 일은 맨 아래에, 취소는 따로 둔다. */
export function ActionSheet({ thumb = false }: P = {}) {
  const id = useId();
  const [open, setOpen] = useState(thumb);
  const [say, setSay] = useState('');
  const box = useOverlay<HTMLDivElement>(open && !thumb, () => setOpen(false));
  return (
    <div className="wc bs-stage">
      <div className="wc-card bs-set">
        <Icon name="menu_book" size={24} />
        <span>
          <b>기초 한자</b>
          <small>80자</small>
        </span>
        <button className="wc-icon-btn" aria-label="기초 한자 할 일" aria-haspopup="dialog" onClick={() => setOpen(true)}>
          <Icon name="more_horiz" size={24} />
        </button>
      </div>
      <span className="wc-muted" role="status">
        {say}
      </span>
      {open && (
        <div className="bs-veil is-bottom" onPointerDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div ref={box.ref} onKeyDown={box.onKeyDown} className="bs-sheet" role="dialog" aria-modal="true" aria-labelledby={id}>
            <h3 id={id}>기초 한자</h3>
            <ul>
              {ACTS.map((a) => (
                <li key={a.label}>
                  <button data-danger={a.danger || undefined} onClick={() => (setOpen(false), setSay(a.done))}>
                    <Icon name={a.icon} size={24} />
                    {a.label}
                  </button>
                </li>
              ))}
            </ul>
            <button className="wc-btn is-tonal" onClick={() => setOpen(false)}>
              취소
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
