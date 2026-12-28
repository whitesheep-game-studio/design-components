import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import './common.css';
import './templates.css';

/*
 * WSDS 1.1.0 화면 템플릿 8종(design-system docs/04-patterns/screen-templates.md).
 * 컴포넌트를 한 화면에 어떻게 조합하는지 보여 준다. 화면마다 상태를 바꾸고 나쁜 예와 비교할 수 있다.
 * 넓은 화면에서는 같은 구성 요소를 옆 칸으로 옮긴다(@container ws).
 */

export type TemplateState = 'normal' | 'loading' | 'empty' | 'error';
type Props = { thumb?: boolean };
type View = { state: TemplateState; retry: () => void; reset: () => void };

const STATE_NAMES: Record<TemplateState, string> = { normal: '정상', loading: '로딩', empty: '빈 상태', error: '오류' };

/** 예제 조작 줄 + 화면. 조작 줄은 설명용이며 실제 앱 화면에는 없다. */
function Template({
  thumb,
  states,
  why,
  good,
  bad,
}: Props & { states: TemplateState[]; why: string[]; good: (view: View) => ReactNode; bad: () => ReactNode }) {
  const [state, setState] = useState<TemplateState>('normal');
  const [wrong, setWrong] = useState(false);
  const back = () => setState('normal');
  return (
    <div className="wc tp">
      {!thumb && (
        <div className="tp-tools">
          <label>
            상태
            <select className="ws-select is-compact" aria-label="상태" value={state} disabled={wrong} onChange={(e) => setState(e.target.value as TemplateState)}>
              {states.map((s) => (
                <option key={s} value={s}>
                  {STATE_NAMES[s]}
                </option>
              ))}
            </select>
          </label>
          <label>
            <input type="checkbox" checked={wrong} onChange={(e) => setWrong(e.target.checked)} />
            나쁜 예 보기
          </label>
        </div>
      )}
      {wrong && (
        <div className="tp-why" role="note" aria-label="나쁜 예인 이유">
          <Icon name="cancel" size={20} />
          <ul>
            {why.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="tp-screen" data-example={wrong ? 'bad' : 'good'}>
        {wrong ? bad() : good({ state, retry: back, reset: back })}
      </div>
    </div>
  );
}

function Bar({ title, back, children }: { title: string; back?: boolean; children?: ReactNode }) {
  return (
    <header className="tp-bar">
      {back && <IconButton icon="arrow_back" label="뒤로" />}
      <h3>{title}</h3>
      {children}
    </header>
  );
}

function IconButton({ icon, label, pressed, onClick }: { icon: IconName; label: string; pressed?: boolean; onClick?: () => void }) {
  return (
    <button type="button" className="wc-icon-btn" aria-label={label} aria-pressed={pressed} onClick={onClick}>
      <Icon name={icon} filled={pressed} />
    </button>
  );
}

function Row({ title, note, icon, trailing }: { title: string; note?: string; icon?: IconName; trailing?: ReactNode }) {
  return (
    <li>
      <button type="button" className="tp-row">
        {icon && <Icon name={icon} />}
        <span className="tp-row-text">
          {title}
          {note && <small>{note}</small>}
        </span>
        {trailing ?? <Icon name="chevron_right" size={20} />}
      </button>
    </li>
  );
}

/** 내용 자리를 미리 잡는 로딩. 상태는 한 번만 알린다. */
function Loading({ rows = 4, label }: { rows?: number; label: string }) {
  return (
    <div role="status">
      <span className="wc-visually-hidden">{label} 불러오는 중</span>
      <ul className="tp-list" aria-hidden="true">
        {Array.from({ length: rows }, (_, i) => (
          <li key={i} className="tp-skeleton">
            <i />
            <i />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Message({ icon, title, text, action, onAction }: { icon: IconName; title: string; text: string; action: string; onAction: () => void }) {
  return (
    <div className="tp-message" role="status">
      <Icon name={icon} size={40} />
      <h4>{title}</h4>
      <p className="wc-muted">{text}</p>
      <button type="button" className="wc-btn is-tonal" onClick={onAction}>
        {action}
      </button>
    </div>
  );
}

const Failed = ({ what, retry }: { what: string; retry: () => void }) => (
  <Message icon="cloud_off" title={`${what} 불러오지 못했어요`} text="연결을 확인한 뒤 다시 시도해 주세요." action="다시 시도" onAction={retry} />
);

const Meter = ({ value, label }: { value: number; label: string }) => (
  <div className="tp-meter" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
    <i style={{ width: `${value}%` }} />
  </div>
);

const TABS: [IconName, string][] = [
  ['home', '홈'],
  ['menu_book', '학습'],
  ['bar_chart', '기록'],
  ['settings', '설정'],
];

/** 1. 홈: 지금 할 일 하나를 크게, 나머지는 목록으로. */
export function HomeTemplate({ thumb }: Props) {
  const [tab, setTab] = useState('홈');
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'empty', 'error']}
      why={['카드가 모두 같은 크기라 무엇부터 할지 알 수 없다.', '주 버튼이 네 개라 주 동작이 없는 것과 같다.']}
      good={({ state, retry, reset }) => (
        <div className="tp-nav-layout">
          <div className="tp-main">
            <Bar title="오늘의 단어">
              <IconButton icon="search" label="검색" />
            </Bar>
            <div className="tp-body">
              {state === 'loading' && <Loading label="오늘 할 일을" />}
              {state === 'error' && <Failed what="오늘 할 일을" retry={retry} />}
              {state === 'empty' && (
                <Message icon="menu_book" title="아직 학습을 시작하지 않았어요" text="단어장을 고르면 여기에 오늘 할 일이 보여요." action="단어장 고르기" onAction={reset} />
              )}
              {state === 'normal' && (
                <>
                  <section className="wc-card tp-hero" aria-label="이어서 학습">
                    <span className="wc-muted">기초 단어 · 2장</span>
                    <h4>인사말 이어서 보기</h4>
                    <Meter value={60} label="2장 진도" />
                    <span className="wc-muted">20개 중 12개</span>
                    <button type="button" className="wc-btn is-filled is-wide">
                      이어서 학습
                    </button>
                  </section>
                  <section aria-label="다른 할 일">
                    <h4 className="tp-section">다른 할 일</h4>
                    <ul className="tp-list">
                      <Row icon="refresh" title="복습" note="오늘 8개" />
                      <Row icon="bookmark" title="북마크" note="24개" />
                      <Row icon="quiz" title="짧은 시험" note="약 3분" />
                    </ul>
                  </section>
                </>
              )}
            </div>
          </div>
          <nav className="tp-nav" aria-label="주요 화면">
            {TABS.map(([icon, label]) => (
              <button key={label} type="button" aria-current={tab === label ? 'page' : undefined} onClick={() => setTab(label)}>
                <Icon name={icon} filled={tab === label} />
                {label}
              </button>
            ))}
          </nav>
        </div>
      )}
      bad={() => (
        <>
          <Bar title="홈" />
          <div className="tp-body tp-bad-grid">
            {['학습', '복습', '북마크', '시험'].map((name) => (
              <section key={name} className="wc-card">
                <h4>{name}</h4>
                <button type="button" className="wc-btn is-filled">
                  시작
                </button>
              </section>
            ))}
          </div>
        </>
      )}
    />
  );
}

const WORDS = [
  { word: '약속', kind: '명사', level: '기초' },
  { word: '걷다', kind: '동사', level: '기초' },
  { word: '고요하다', kind: '형용사', level: '중급' },
  { word: '나누다', kind: '동사', level: '중급' },
  { word: '바람', kind: '명사', level: '기초' },
];
const KINDS = ['명사', '동사', '형용사'];

/** 2. 목록과 필터: 조건은 칩으로 보이고, 결과 수와 초기화를 함께 둔다. */
export function ListTemplate({ thumb }: Props) {
  const [picked, setPicked] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const shown = WORDS.filter((w) => (!picked.length || picked.includes(w.kind)) && w.word.includes(query.trim()));
  const clear = () => {
    setPicked([]);
    setQuery('');
  };
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'empty', 'error']}
      why={['조건 세 개가 드롭다운 안에 숨어 지금 무엇으로 거르는지 안 보인다.', '바꿀 때마다 두 번 이상 눌러야 하고, 결과 수와 초기화가 없다.']}
      good={({ state, retry, reset }) => (
        <>
          <Bar title="단어장">
            <IconButton icon="add" label="단어 추가" />
          </Bar>
          <div className="tp-body">
            <label className="tp-search">
              <Icon name="search" />
              <span className="wc-visually-hidden">단어 찾기</span>
              <input type="search" placeholder="단어 찾기" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <div className="tp-chips" role="group" aria-label="품사">
              {KINDS.map((kind) => {
                const on = picked.includes(kind);
                return (
                  <button key={kind} type="button" aria-pressed={on} onClick={() => setPicked(on ? picked.filter((k) => k !== kind) : [...picked, kind])}>
                    {on && <Icon name="check" size={16} />}
                    {kind}
                  </button>
                );
              })}
            </div>
            {state === 'loading' && <Loading rows={5} label="단어를" />}
            {state === 'error' && <Failed what="단어를" retry={retry} />}
            {state === 'empty' && (
              <Message icon="bookmark_add" title="아직 저장한 단어가 없어요" text="학습 중에 북마크를 누르면 여기에 모여요." action="학습하러 가기" onAction={reset} />
            )}
            {state === 'normal' &&
              (shown.length ? (
                <>
                  <p className="wc-muted" role="status">
                    단어 {shown.length}개
                  </p>
                  <ul className="tp-list">
                    {shown.map((w) => (
                      <Row key={w.word} title={w.word} note={`${w.kind} · ${w.level}`} />
                    ))}
                  </ul>
                </>
              ) : (
                <Message icon="search_off" title="조건에 맞는 단어가 없어요" text="조건을 지우면 모든 단어를 볼 수 있어요." action="조건 지우기" onAction={clear} />
              ))}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="단어장" />
          <div className="tp-body">
            <div className="tp-bad-selects">
              {['품사', '난이도', '정렬'].map((name) => (
                <select key={name} className="ws-select" aria-label={name}>
                  <option>{name}</option>
                </select>
              ))}
            </div>
            <ul className="tp-list">
              {WORDS.slice(0, 3).map((w) => (
                <Row key={w.word} title={w.word} />
              ))}
            </ul>
          </div>
        </>
      )}
    />
  );
}

const PARTS = ['뜻', '쓰임', '예문'];

/** 3. 상세·읽기: 본문이 먼저, 목차는 넓으면 옆·좁으면 본문 위 접이식. */
export function DetailTemplate({ thumb }: Props) {
  const id = useId();
  const [saved, setSaved] = useState(false);
  const go = (i: number) => {
    const part = document.getElementById(`${id}-${i}`);
    part?.scrollIntoView({ block: 'start' });
    part?.focus({ preventScroll: true });
  };
  const contents = PARTS.map((part, i) => (
    <li key={part}>
      <button type="button" className="wc-btn is-text" onClick={() => go(i)}>
        {part}
      </button>
    </li>
  ));
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'error']}
      why={['탭 안에 또 탭이 있어 지금 위치를 알기 어렵다.', '이어서 읽을 짧은 글을 탭으로 쪼개 앞뒤를 비교할 수 없다.']}
      good={({ state, retry }) => (
        <>
          <Bar title="약속" back>
            <IconButton icon="bookmark" label="북마크" pressed={saved} onClick={() => setSaved(!saved)} />
          </Bar>
          <div className="tp-body">
            {state === 'loading' && <Loading rows={3} label="단어 설명을" />}
            {state === 'error' && <Failed what="단어 설명을" retry={retry} />}
            {state === 'normal' && (
              <div className="tp-read">
                <nav className="tp-toc-side" aria-label="목차">
                  <ul>{contents}</ul>
                </nav>
                <article>
                  <details className="tp-toc-inline">
                    <summary>목차</summary>
                    <ul>{contents}</ul>
                  </details>
                  <h4 id={`${id}-0`} tabIndex={-1}>
                    뜻
                  </h4>
                  <p>다른 사람과 앞으로의 일을 미리 정하는 것, 또는 그렇게 정한 내용.</p>
                  <h4 id={`${id}-1`} tabIndex={-1}>
                    쓰임
                  </h4>
                  <p>‘약속을 하다’, ‘약속을 지키다’처럼 쓴다. 시간과 장소를 정할 때 자주 쓴다.</p>
                  <h4 id={`${id}-2`} tabIndex={-1}>
                    예문
                  </h4>
                  <p>친구와 세 시에 만나기로 약속했다.</p>
                  <details className="tp-more">
                    <summary>비슷한 말 보기</summary>
                    <p>언약, 기약</p>
                  </details>
                </article>
              </div>
            )}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="약속" back />
          <div className="tp-body">
            {[
              ['설명', '예문', '기록'],
              ['뜻', '쓰임', '비슷한 말'],
            ].map((names) => (
              <div key={names[0]} className="tp-bad-tabs">
                {names.map((name, i) => (
                  <button key={name} type="button" aria-pressed={i === 0}>
                    {name}
                  </button>
                ))}
              </div>
            ))}
            <p>다른 사람과 앞으로의 일을 미리 정하는 것.</p>
          </div>
        </>
      )}
    />
  );
}

/** 4. 검색 결과: 검색어를 남기고, 결과가 없으면 다음 행동을 준다. */
export function SearchTemplate({ thumb }: Props) {
  const [query, setQuery] = useState('다');
  const found = query.trim() ? WORDS.filter((w) => w.word.includes(query.trim())) : [];
  const none = (
    <Message icon="search_off" title={`‘${query.trim()}’ 결과가 없어요`} text="철자를 확인하거나 더 짧은 말로 찾아 보세요." action="검색어 지우기" onAction={() => setQuery('')} />
  );
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'error']}
      why={['결과가 없다는 말도, 다음에 할 일도 없어 고장처럼 보인다.', '무엇을 찾았는지 검색어가 남아 있지 않다.']}
      good={({ state, retry }) => (
        <>
          <header className="tp-bar">
            <IconButton icon="arrow_back" label="뒤로" />
            <label className="tp-search">
              <span className="wc-visually-hidden">단어 검색</span>
              <input type="search" placeholder="단어 검색" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
          </header>
          <div className="tp-body">
            {state === 'loading' && <Loading label="검색 결과를" />}
            {state === 'error' && <Failed what="검색 결과를" retry={retry} />}
            {state === 'normal' && !query.trim() && (
              <section aria-label="최근 검색">
                <h4 className="tp-section">최근 검색</h4>
                <div className="tp-chips">
                  {['걷다', '바람'].map((word) => (
                    <button key={word} type="button" onClick={() => setQuery(word)}>
                      <Icon name="history" size={16} />
                      {word}
                    </button>
                  ))}
                </div>
              </section>
            )}
            {state === 'normal' &&
              query.trim() &&
              (found.length ? (
                <>
                  <p className="wc-muted" role="status">
                    결과 {found.length}개
                  </p>
                  <ul className="tp-list">
                    {found.map((w) => (
                      <Row key={w.word} title={w.word} trailing={<span className="tp-tag">{w.kind}</span>} />
                    ))}
                  </ul>
                </>
              ) : (
                none
              ))}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="검색 결과" back />
          <div className="tp-body" />
        </>
      )}
    />
  );
}

/** 5. 입력 폼: 레이블은 항상 보이고, 오류는 그 칸 아래에 쓴다. */
export function FormTemplate({ thumb }: Props) {
  const id = useId();
  const [name, setName] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({ name: '', agree: '' });
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState(false);
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'error']}
      why={['오류가 잠깐 떴다 사라져 어느 칸을 고칠지 알 수 없다.', '레이블이 placeholder뿐이라 입력하면 무슨 칸인지 사라진다.']}
      good={({ state, retry }) => (
        <>
          <Bar title="단어장 만들기" back />
          <form
            className="tp-body tp-form"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const next = { name: name.trim() ? '' : '단어장 이름을 입력해 주세요.', agree: agree ? '' : '공개 범위를 확인해 주세요.' };
              setErrors(next);
              setSent(!next.name && !next.agree);
              const first = next.name ? 'name' : next.agree ? 'agree' : '';
              if (first) document.getElementById(`${id}-${first}`)?.focus();
            }}
          >
            {state === 'error' && (
              <div className="tp-banner" role="alert">
                <Icon name="error" />
                <span>저장하지 못했어요. 입력한 내용은 그대로 있어요.</span>
                <button type="button" className="wc-btn is-text" onClick={retry}>
                  다시 시도
                </button>
              </div>
            )}
            <div className="tp-field">
              <label htmlFor={`${id}-name`}>단어장 이름</label>
              <input
                id={`${id}-name`}
                className="wc-input"
                value={name}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? `${id}-name-e` : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors({ ...errors, name: '' });
                }}
              />
              {errors.name && (
                <p id={`${id}-name-e`} className="wc-error">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="tp-field">
              <label htmlFor={`${id}-goal`}>하루 목표</label>
              <select id={`${id}-goal`} className="ws-select" defaultValue="10">
                {[5, 10, 20, 30].map((n) => (
                  <option key={n} value={n}>
                    {n}개
                  </option>
                ))}
              </select>
            </div>
            <div className="tp-field">
              <label>
                <input
                  id={`${id}-agree`}
                  type="checkbox"
                  checked={agree}
                  aria-invalid={!!errors.agree}
                  aria-describedby={errors.agree ? `${id}-agree-e` : undefined}
                  onChange={(e) => {
                    setAgree(e.target.checked);
                    setErrors({ ...errors, agree: '' });
                  }}
                />
                나만 볼 수 있다는 것을 확인했어요
              </label>
              {errors.agree && (
                <p id={`${id}-agree-e`} className="wc-error">
                  {errors.agree}
                </p>
              )}
            </div>
            <button type="submit" className="wc-btn is-filled is-wide" disabled={state === 'loading'}>
              {state === 'loading' ? '저장하는 중…' : '만들기'}
            </button>
            <p role="status" className="wc-muted">
              {sent ? '단어장을 만들었어요.' : ''}
            </p>
          </form>
        </>
      )}
      bad={() => (
        <>
          <Bar title="단어장 만들기" back />
          <div className="tp-body tp-form">
            <input className="wc-input" placeholder="단어장 이름" aria-label="단어장 이름" />
            <input className="wc-input" placeholder="하루 목표" aria-label="하루 목표" />
            <button
              type="button"
              className="wc-btn is-filled is-wide"
              onClick={() => {
                setToast(true);
                setTimeout(() => setToast(false), 2000);
              }}
            >
              만들기
            </button>
            {toast && (
              <p className="tp-toast" role="status">
                잘못된 입력이 있습니다.
              </p>
            )}
          </div>
        </>
      )}
    />
  );
}

const STEPS: { title: string; text: string; options: string[] }[] = [
  { title: '무엇을 배우고 싶나요?', text: '나중에 설정에서 바꿀 수 있어요.', options: ['기초 단어', '여행 표현', '시험 준비'] },
  { title: '하루에 얼마나 할까요?', text: '가볍게 시작해도 좋아요.', options: ['5분', '10분', '20분'] },
];

/** 6. 온보딩: 꼭 필요한 선택만 두세 단계, 언제든 건너뛴다. */
export function OnboardingTemplate({ thumb }: Props) {
  const id = useId();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([0, 1]);
  const done = step === STEPS.length;
  return (
    <Template
      thumb={thumb}
      states={['normal']}
      why={['기능 설명을 다 넘겨야 쓸 수 있고 건너뛸 수 없다.', '써 보기 전의 설명은 기억에 남지 않는다. 필요한 순간에 Coachmark로 알린다.']}
      good={() => (
        <div className="tp-onboard">
          <header className="tp-bar">
            {step > 0 && !done && <IconButton icon="arrow_back" label="이전 단계" onClick={() => setStep(step - 1)} />}
            <span className="tp-grow" />
            {!done && (
              <button type="button" className="wc-btn is-text" onClick={() => setStep(STEPS.length)}>
                건너뛰기
              </button>
            )}
          </header>
          {done ? (
            <Message icon="check_circle" title="준비됐어요" text="첫 단어부터 바로 시작해요." action="처음부터 보기" onAction={() => setStep(0)} />
          ) : (
            <div className="tp-body tp-step">
              <p className="wc-muted">
                {STEPS.length}단계 중 {step + 1}단계
              </p>
              <h3 id={`${id}-q`}>{STEPS[step].title}</h3>
              <p className="wc-muted">{STEPS[step].text}</p>
              <div className="tp-choices" role="radiogroup" aria-labelledby={`${id}-q`}>
                {STEPS[step].options.map((option, i) => (
                  <label key={option} className="tp-choice">
                    <input type="radio" name={`${id}-${step}`} checked={answers[step] === i} onChange={() => setAnswers(answers.map((a, n) => (n === step ? i : a)))} />
                    {option}
                  </label>
                ))}
              </div>
              <div className="tp-dots" aria-hidden="true">
                {STEPS.map((s, i) => (
                  <i key={s.title} data-on={i === step} />
                ))}
              </div>
              <button type="button" className="wc-btn is-filled is-wide" onClick={() => setStep(step + 1)}>
                {step === STEPS.length - 1 ? '학습 시작' : '다음'}
              </button>
            </div>
          )}
        </div>
      )}
      bad={() => (
        <div className="tp-onboard">
          <div className="tp-body tp-step">
            <p className="wc-muted">1 / 7</p>
            <h3>강력한 기능을 소개합니다</h3>
            <p>북마크, 복습, 시험, 통계, 위젯, 알림, 동기화를 지원합니다. 다음 화면에서 하나씩 설명합니다.</p>
            <button type="button" className="wc-btn is-filled is-wide">
              다음
            </button>
          </div>
        </div>
      )}
    />
  );
}

const PLANS = [
  { id: 'month', name: '월간', price: '4,900원', note: '매달 자동 결제' },
  { id: 'year', name: '연간', price: '39,000원', note: '매년 자동 결제 · 한 달 약 3,250원' },
];

/** 7. 구매·후원: 총액과 갱신 조건을 고르기 전에, 복원은 늘 보이게. 결제 확인은 스토어 창이 한다. */
export function PurchaseTemplate({ thumb }: Props) {
  const id = useId();
  const [plan, setPlan] = useState('month');
  const chosen = PLANS.find((p) => p.id === plan)!;
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'error']}
      why={['총액과 자동 결제 조건이 없어 누른 뒤에야 안다.', '남은 시간으로 재촉하고, 닫기와 구매 복원이 없다.']}
      good={({ state, retry }) => (
        <>
          <header className="tp-bar">
            <h3>광고 없이 쓰기</h3>
            <IconButton icon="close" label="닫기" />
          </header>
          <div className="tp-body">
            {state === 'loading' && <Loading rows={2} label="상품을" />}
            {state === 'error' && <Failed what="상품을" retry={retry} />}
            {state === 'normal' && (
              <>
                <ul className="tp-benefits">
                  {['모든 화면에서 광고 제거', '단어장 개수 제한 없음'].map((text) => (
                    <li key={text}>
                      <Icon name="check" size={20} />
                      {text}
                    </li>
                  ))}
                </ul>
                <div className="tp-choices" role="radiogroup" aria-label="기간">
                  {PLANS.map((p) => (
                    <label key={p.id} className="tp-choice">
                      <input type="radio" name={`${id}-plan`} checked={plan === p.id} onChange={() => setPlan(p.id)} />
                      <span className="tp-row-text">
                        {p.name}
                        <small>{p.note}</small>
                      </span>
                      <strong>{p.price}</strong>
                    </label>
                  ))}
                </div>
                <button type="button" className="wc-btn is-filled is-wide">
                  {chosen.name} {chosen.price} 구독하기
                </button>
                <p className="wc-muted">언제든 스토어의 구독 관리에서 해지할 수 있어요.</p>
                <button type="button" className="wc-btn is-text">
                  구매 복원
                </button>
              </>
            )}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="특별 할인!" />
          <div className="tp-body">
            <p className="tp-bad-timer">남은 시간 04:59</p>
            <button type="button" className="wc-btn is-filled is-wide">
              무료로 시작하기
            </button>
            <p className="tp-bad-small">조건에 따라 요금이 청구될 수 있음</p>
          </div>
        </>
      )}
    />
  );
}

const WEEK: [string, number][] = [
  ['월', 12],
  ['화', 20],
  ['수', 8],
  ['목', 24],
  ['금', 16],
];

/** 8. 결과·통계: 결론 한 줄 → 값 → 추세 → 다음 할 일. 차트 값은 글자로도 읽힌다. */
export function StatsTemplate({ thumb }: Props) {
  return (
    <Template
      thumb={thumb}
      states={['normal', 'loading', 'empty', 'error']}
      why={['그래프만 있고 값과 단위가 없어 몇 개를 했는지 모른다.', '무엇이 좋아졌는지, 다음에 무엇을 할지 말해 주지 않는다.']}
      good={({ state, retry, reset }) => (
        <>
          <Bar title="이번 주 기록" />
          <div className="tp-body">
            {state === 'loading' && <Loading rows={3} label="기록을" />}
            {state === 'error' && <Failed what="기록을" retry={retry} />}
            {state === 'empty' && (
              <Message icon="bar_chart" title="이번 주 기록이 아직 없어요" text="단어를 하나만 봐도 여기에 기록돼요." action="학습 시작" onAction={reset} />
            )}
            {state === 'normal' && (
              <div className="tp-stats">
                <section className="wc-card" aria-label="요약">
                  <h4>목요일에 가장 많이 했어요</h4>
                  <dl className="tp-numbers">
                    <div>
                      <dt>학습한 단어</dt>
                      <dd>80개</dd>
                    </div>
                    <div>
                      <dt>정답률</dt>
                      <dd>85%</dd>
                    </div>
                  </dl>
                </section>
                <figure className="wc-card tp-chart">
                  <figcaption>요일별 학습한 단어(개)</figcaption>
                  <ol>
                    {WEEK.map(([day, n]) => (
                      <li key={day}>
                        <span>{n}</span>
                        <i style={{ height: n * 4 }} aria-hidden="true" />
                        <span>{day}</span>
                      </li>
                    ))}
                  </ol>
                </figure>
                <section aria-label="다음 할 일">
                  <h4 className="tp-section">다음 할 일</h4>
                  <ul className="tp-list">
                    <Row icon="refresh" title="틀린 단어 복습" note="12개 · 약 4분" />
                  </ul>
                </section>
              </div>
            )}
          </div>
        </>
      )}
      bad={() => (
        <>
          <Bar title="통계" />
          <div className="tp-body">
            <div className="wc-card tp-chart">
              <ol aria-hidden="true">
                {WEEK.map(([day, n]) => (
                  <li key={day}>
                    <i style={{ height: n * 4 }} />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </>
      )}
    />
  );
}
