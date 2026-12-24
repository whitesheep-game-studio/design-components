import { useEffect, useState } from 'react';
import { strToU8, zipSync } from 'fflate';
import { Frame, skinPlatforms, type Skin } from '../kit/frames';
import type { KitEntry } from '../kit';
import { copyText } from '../mobile/clipboard';
import { kitSpec, targets } from '../spec';
import { CodePreview } from './shared';

/** 부품을 옮겨 다녀도 고른 테마를 이어 간다. 탭을 닫으면 잊는다. */
function useKept(key: string) {
  const [value, setValue] = useState(() => { try { return sessionStorage.getItem(key) ?? ''; } catch { return ''; } });
  const keep = (next: string) => { setValue(next); try { sessionStorage.setItem(key, next); } catch { /* 저장소를 막아 두면 이 화면에서만 쓴다. */ } };
  return [value, keep] as const;
}

export function KitPage({ item }: { item: KitEntry }) {
  const [mode, setMode] = useKept('kit-mode');
  const [picked, setPicked] = useKept('kit-skin');
  const dark = mode === 'dark';
  const skin: Skin | undefined = picked === 'modern' && skinPlatforms.includes(item.platform) ? 'modern' : undefined;
  const [target, setTarget] = useState('React');
  const [bundle, setBundle] = useState({ url: '', code: '' });
  const [notice, setNotice] = useState('');
  const [manual, setManual] = useState('');
  useEffect(() => {
    let cancelled = false,
      url = '';
    import('../kit/sources')
      .then(({ bundleFor }) => {
        if (cancelled) return;
        const files = bundleFor(item, skin);
        const root = { web: 'ww', mobile: 'wm', windows: 'wn', macos: 'wx' }[item.platform];
        files.unshift(
          {
            path: 'Example.tsx',
            text: `import './ws/tokens.css'
import './ws/${item.platform}/base.css'
import { Demo } from './ws/${item.source.replace('.tsx', '')}'${skin ? `\nimport './ws/themes/${skin}.css'` : ''}
export default function Example(){
 return <div className="ws ${root}"${skin ? ` data-theme="light" data-skin="${skin}"` : ''} style={{position:'relative',height:620,background:"var(--ws-bg)",overflow:'auto',transform:'translateZ(0)'}}><Demo/></div>
}`,
          },
          {
            path: 'README.md',
            text: 'React 19 + TypeScript (Vite) 프로젝트의 src에 풀고 Example을 렌더링하세요. 아이콘은 Google Material Symbols (Apache-2.0, https://www.apache.org/licenses/LICENSE-2.0)입니다.' +
              (skin ? `\n\n${skin} 테마(WSDS)를 켠 묶음입니다. 다크는 루트의 data-theme을 dark로 바꾸세요. 애플 기기가 아니면 Pretendard JP(OFL-1.1)를 씁니다: npm i @fontsource-variable/pretendard-jp 뒤 import '@fontsource-variable/pretendard-jp'. 없으면 기기 기본 글꼴로 보입니다.` : ''),
          },
        );
        const code = files.map((f) => '===== FILE: ' + f.path + ' =====\n' + f.text).join('\n\n');
        const data = zipSync(Object.fromEntries(files.map((f) => [f.path, strToU8(f.text)])));
        url = URL.createObjectURL(new Blob([new Uint8Array(data)], { type: 'application/zip' }));
        setBundle({ url, code });
      })
      .catch(() => setNotice('소스를 불러올 수 없습니다. 새로고침해 주세요.'));
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [item, skin]);
  const spec = kitSpec(item, target, bundle.code, skin);
  async function copy(value: string) {
    try {
      await copyText(value);
      setManual('');
      setNotice('복사했습니다.');
    } catch {
      setManual(value);
      setNotice('아래 내용을 직접 복사하세요.');
    }
  }
  return (
    <>
      <h1>{item.name}</h1>
      <p>{item.description}</p>
      <label>
        <input type="checkbox" checked={dark} onChange={(e) => setMode(e.target.checked ? 'dark' : '')} /> 다크 모드
      </label>
      {skinPlatforms.includes(item.platform) && (
        <span style={{ marginLeft: 16 }}>
          <label htmlFor="skin">테마</label>{' '}
          <select id="skin" value={skin ?? ''} onChange={(e) => setPicked(e.target.value)}>
            <option value="">기본</option>
            <option value="modern">modern</option>
          </select>
        </span>
      )}
      <div className={'kit-layout ' + (item.platform === 'mobile' ? 'handset' : '')}>
        <section className="stage" aria-label="동작 예제">
          <Frame entry={item} theme={dark ? 'dark' : 'light'} skin={skin}>
            <item.Demo />
          </Frame>
        </section>
        <section className="guide">
          <div className="eyebrow">{item.english}</div>
          <h2>사용 안내</h2>
          <ul>
            {item.behavior.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p>{item.specs.map((s) => s.label + ' ' + s.value).join(' · ')}</p>
          <h2>접근성</h2>
          <ul>
            {item.a11y.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="export-card">
            <label htmlFor="target">구현 기술</label>
            <select id="target" value={target} onChange={(e) => setTarget(e.target.value)}>
              {targets[item.platform].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <p>
              {target === 'React'
                ? 'React + TypeScript'
                : 'React 소스는 기준 구현입니다. 명세의 대상 기술만 변경됩니다.'}
            </p>
            <button className="primary-button" disabled={!bundle.url} onClick={() => copy(spec)}>
              AI 구현 명세 복사
            </button>
            <div className="export-secondary">
              <button disabled={!bundle.url} onClick={() => copy(bundle.code)}>
                코드 복사
              </button>
              {bundle.url && (
                <a href={bundle.url} download={item.platform + '-' + item.id + '.zip'}>
                  ZIP 다운로드 ↓
                </a>
              )}
            </div>
            <div role="status">{notice}</div>
            {manual && (
              <textarea aria-label="직접 복사" readOnly value={manual} onFocus={(e) => e.target.select()} />
            )}
          </div>
          <h2>React 코드</h2>
          <CodePreview text={bundle.code} />
          <h2>AI 구현 명세</h2>
          <CodePreview text={spec} />
        </section>
      </div>
    </>
  );
}
