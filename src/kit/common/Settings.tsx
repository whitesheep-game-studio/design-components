import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from '../Icon';
import './common.css';

/*
 * WSDS 0.1.8 설정 템플릿(docs/04-patterns/settings-template.md): 표시 언어 · 화면 테마 · 글꼴.
 * 구성과 문구는 flutter-shared MobileSettingsPage(칸지결)를 따른다.
 */

const LANGS_FEW = [
  ['ko', '한국어'],
  ['ja', '日本語'],
  ['en', 'English'],
];
const LANGS_MANY = [...LANGS_FEW, ['zh-Hans', '简体中文'], ['es', 'Español'], ['vi', 'Tiếng Việt']];

// flutter-shared light_color.dart 의 12가지 라이트 색상(저장 id 고정).
const LIGHT_COLORS: [string, string, string][] = [
  ['kanji', '초록', '#365F4C'],
  ['forest', '숲', '#244D3F'],
  ['deep_green', '짙은 초록', '#1E4537'],
  ['earth', '흙', '#2F4A3A'],
  ['teal', '청록', '#1E5560'],
  ['navy', '남색', '#1F3B5C'],
  ['indigo', '남보라', '#2A2F5B'],
  ['plum', '자두', '#4B2E4F'],
  ['wine', '와인', '#5A1F2E'],
  ['brick', '벽돌', '#8A3B2B'],
  ['charcoal', '차콜', '#2F363F'],
  ['slate', '회청색', '#52677A'],
];

const FONTS = {
  system: 'system-ui, sans-serif',
  pretendard: "Pretendard, 'Pretendard JP', system-ui, sans-serif",
  'pretendard-jp': "'Pretendard JP', system-ui, sans-serif",
};

type Mode = 'system' | 'light' | 'dark';
type Style = 'standard' | 'eink' | 'contrast';

function Radio({ name, value, checked, label, onChange }: { name: string; value: string; checked: boolean; label: string; onChange: (v: string) => void }) {
  return (
    <label className="wc-line wc-choice">
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} />
      <span>{label}</span>
    </label>
  );
}

/** 표시 언어(3개 이하 라디오 · 4개 이상 드롭다운) → 화면 테마(3개 라디오 + 옵션 더보기) → 글꼴(시스템 서체 · Pretendard). 바꾸면 즉시 적용. */
export function SettingsTemplate({ thumb = false }: { thumb?: boolean } = {}) {
  const id = useId();
  const [many, setMany] = useState(false);
  const [lang, setLang] = useState('system');
  const [mode, setMode] = useState<Mode>('system');
  const [style, setStyle] = useState<Style>('standard');
  const [color, setColor] = useState('kanji');
  const [font, setFont] = useState<'system' | 'pretendard'>('pretendard');
  const dialog = useRef<HTMLDialogElement>(null);
  const langs = many ? LANGS_MANY : LANGS_FEW;
  useEffect(() => {
    if (!langs.some(([code]) => code === lang)) setLang('system');
  }, [langs, lang]);
  const family = font === 'system' ? FONTS.system : lang === 'ja' ? FONTS['pretendard-jp'] : FONTS.pretendard;
  // E Ink·고대비를 켜면 라디오는 그 방식의 밝기를 따라 표시만 바뀐다.
  const shownMode: Mode = style === 'eink' ? 'light' : style === 'contrast' ? 'dark' : mode;
  const colorOk = style === 'standard' && shownMode !== 'dark';
  const swatch = LIGHT_COLORS.find(([c]) => c === color)![2];
  return (
    <div className="wc wc-setpage" style={{ fontFamily: family, '--wc-accent': swatch } as CSSProperties}>
      <section className="wc-card is-list" aria-labelledby={`${id}-l`}>
        <h3 id={`${id}-l`} className="wc-set-head">
          표시 언어
        </h3>
        {many ? (
          <label className="wc-line wc-set-row">
            <span>언어</span>
            <select className="ws-select" value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="system">기기 언어 따르기</option>
              {langs.map(([code, name]) => (
                <option key={code} value={code} lang={code}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <div role="radiogroup" aria-labelledby={`${id}-l`}>
            <Radio name={`${id}-lang`} value="system" checked={lang === 'system'} label="기기 언어 따르기" onChange={setLang} />
            {langs.map(([code, name]) => (
              <Radio key={code} name={`${id}-lang`} value={code} checked={lang === code} label={name} onChange={setLang} />
            ))}
          </div>
        )}
      </section>

      <section className="wc-card is-list" aria-labelledby={`${id}-t`}>
        <h3 id={`${id}-t`} className="wc-set-head">
          화면 테마
        </h3>
        <div role="radiogroup" aria-labelledby={`${id}-t`}>
          {(
            [
              ['system', '시스템 설정 따라가기'],
              ['light', '라이트'],
              ['dark', '다크'],
            ] as [Mode, string][]
          ).map(([v, label]) => (
            <Radio
              key={v}
              name={`${id}-mode`}
              value={v}
              checked={shownMode === v}
              label={label}
              onChange={(x) => {
                setMode(x as Mode);
                setStyle('standard');
              }}
            />
          ))}
        </div>
        <div className="wc-set-more">
          <button className="wc-btn is-text" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            옵션 더보기
          </button>
        </div>
      </section>

      <section className="wc-card is-list" aria-labelledby={`${id}-f`}>
        <h3 id={`${id}-f`} className="wc-set-head">
          글꼴
        </h3>
        <div role="radiogroup" aria-labelledby={`${id}-f`}>
          <Radio name={`${id}-font`} value="system" checked={font === 'system'} label="시스템 서체" onChange={(v) => setFont(v as 'system')} />
          <Radio name={`${id}-font`} value="pretendard" checked={font === 'pretendard'} label="Pretendard" onChange={(v) => setFont(v as 'pretendard')} />
        </div>
        <p className="wc-set-preview" aria-label="글꼴 미리보기">
          가나다 ABC あいう 漢字 123
        </p>
        <p className="wc-muted wc-set-note">
          {font === 'pretendard' ? (lang === 'ja' ? 'Pretendard JP 사용 중' : 'Pretendard · 한자는 Pretendard JP로 표시') : '기기 기본 글꼴'}. 어느 글꼴이든
          없는 글자(부수 등)는 대체 글꼴로 표시해요.
        </p>
      </section>

      {!thumb && (
        <label className="wc-row wc-muted">
          <input type="checkbox" checked={many} onChange={(e) => setMany(e.target.checked)} />
          예시: 지원 언어 6개인 앱(드롭다운으로 바뀜)
        </label>
      )}

      <dialog ref={dialog} className="wc-set-dialog" aria-labelledby={`${id}-d`}>
        <h3 id={`${id}-d`}>화면 테마 옵션</h3>
        {(
          [
            ['eink', 'e-ink'],
            ['contrast', '고대비'],
          ] as [Style, string][]
        ).map(([v, label]) => (
          <label key={v} className="wc-set-switch">
            <span>{label}</span>
            <input type="checkbox" role="switch" checked={style === v} onChange={(e) => setStyle(e.target.checked ? v : 'standard')} />
          </label>
        ))}
        <hr />
        <fieldset disabled={!colorOk}>
          <legend>색상 팔레트</legend>
          <div className="wc-swatches">
            {LIGHT_COLORS.map(([c, name, hex]) => (
              <button
                key={c}
                className="wc-swatch"
                style={{ background: hex }}
                aria-label={c === 'kanji' ? `${name} (기본)` : name}
                aria-pressed={color === c}
                onClick={() => setColor(c)}
              >
                {color === c && <Icon name="check" size={18} />}
              </button>
            ))}
          </div>
          {!colorOk && <p className="wc-muted">라이트 모드에만 적용됩니다. e-ink·고대비에서는 사용할 수 없습니다.</p>}
        </fieldset>
        <form method="dialog" className="wc-row wc-set-actions">
          <button className="wc-btn is-text">닫기</button>
        </form>
      </dialog>
    </div>
  );
}
