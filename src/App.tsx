import { useEffect, useMemo, useState } from 'react';
import { components, componentFor, platforms } from './catalog';
import type { Platform } from './catalog';
import { MobileShell, screens } from './mobile/MobileShell';
import type { Screen } from './mobile/MobileShell';
import { copyText } from './mobile/clipboard';
import { createMockSearch, createMockSupport } from './mobile/services';
import type { SearchScenario, SupportScenario } from './mobile/services';
import { buildSpec } from './spec';
import type { Target } from './spec';
function readRoute() {
  const [, platform, screen] = location.hash.replace(/^#/, '').split('/');
  return { platform: platforms.some(p => p.id === platform) ? platform as Platform : 'mobile' as Platform, screen: screens.includes(screen as Screen) ? screen as Screen : 'home' as Screen };
}
type Bundle = { text:string; files:string[] };
export function App() {
  const [route, setRoute] = useState(readRoute);
  const [tab, setTab] = useState<'overview'|'code'|'spec'>('overview');
  const [target, setTarget] = useState<Target>('react');
  const [bundles, setBundles] = useState<Partial<Record<Target,Bundle>>>({});
  const [loadError, setLoadError] = useState('');
  const [loadRetry, setLoadRetry] = useState(0);
  const [notice, setNotice] = useState('');
  const [searchScenario, setSearchScenario] = useState<SearchScenario>('auto');
  const [supportScenario, setSupportScenario] = useState<SupportScenario>('success');
  const [generation, setGeneration] = useState(0);
  const [manualCopy, setManualCopy] = useState('');
  const [renderer, setRenderer] = useState<'react'|'flutter'>('react');
  const [demoSize, setDemoSize] = useState('390');
  const component = componentFor(route.screen);
  const platform = platforms.find(p => p.id === route.platform)!;
  const search = useMemo(() => createMockSearch(searchScenario), [searchScenario]);
  const support = useMemo(() => createMockSupport(supportScenario), [supportScenario]);
  const bundle = bundles[target];
  const spec = useMemo(() => buildSpec(route.screen,target,bundle?.text ?? ''),[route.screen,target,bundle]);
  useEffect(() => {
    const update = () => { setRoute(readRoute()); };
    window.addEventListener('hashchange', update); window.addEventListener('popstate', update);
    return () => { window.removeEventListener('hashchange', update); window.removeEventListener('popstate', update); };
  }, []);
  useEffect(() => {
    document.title = `${route.platform === 'mobile' ? component.english : platform.label} · WhiteSheep Components`;
  }, [component.english, platform.label, route.platform]);
  useEffect(() => {
    const controller = new AbortController(); setLoadError('');
    fetch(`${import.meta.env.BASE_URL}implementation/${target}.json`,{signal:controller.signal}).then(r => {if (!r.ok) throw new Error(); return r.json();}).then((data:Bundle) => setBundles(old => ({...old,[target]:data}))).catch(() => { if (!controller.signal.aborted) setLoadError('구현 자료를 불러오지 못했습니다.'); });
    return () => controller.abort();
  }, [target,loadRetry]);
  useEffect(() => { if (!notice) return; const id=setTimeout(() => setNotice(''),3500); return () => clearTimeout(id); },[notice]);
  const navigate = (next:Screen) => { location.hash = `/mobile/${next}`; };
  const changePlatform = (next:Platform) => { location.hash = `/${next}/${next === 'mobile' ? 'home' : 'overview'}`; };
  const copy = async (kind:'code'|'spec') => {
    if (!bundle) return;
    const text=kind === 'code' ? bundle.text : spec;
    try { await copyText(text); setNotice(kind === 'code' ? '설치 방법·전체 파일·자산 코드를 복사했습니다.' : '선택한 컴포넌트의 명세와 구현 소스를 복사했습니다.'); }
    catch { setManualCopy(text); setNotice('자동 복사를 사용할 수 없어 직접 복사 창을 열었습니다.'); }
  };
  const reset = () => {
    try { localStorage.removeItem('whitesheep.mobile.preferences.v1'); for(const key of ['flutter.ws.components.theme.v1','flutter.ws.components.language.v1','ws.components.theme.v1','ws.components.language.v1']) localStorage.removeItem(key); } catch { /* storage may be disabled */ }
    setSearchScenario('auto'); setSupportScenario('success'); setGeneration(n=>n+1); navigate('home'); setNotice('데모 설정을 초기화했습니다.');
  };
  return <><a className="skip-link" href="#main-content" onClick={e => {e.preventDefault();document.getElementById('main-content')?.focus();}}>본문으로 건너뛰기</a>
    <header className="site-header"><a className="brand" href="#/mobile/home"><span className="brand-symbol">w.</span><span>WhiteSheep <span className="brand-divider">/</span> <strong>Components</strong></span></a><div className="header-links"><span className="version-tag">v0.1.0</span><a href="https://github.com/whitesheep-game-studio/design-components" target="_blank" rel="noreferrer">GitHub ↗</a></div></header>
    <aside className="sidebar"><div className="sidebar-heading">DESIGN LIBRARY</div><nav aria-label="플랫폼">{platforms.map(p=><button key={p.id} className={`platform-link ${route.platform===p.id?'active':''}`} onClick={()=>changePlatform(p.id)} aria-current={route.platform===p.id?'page':undefined}><span className="platform-number">{p.mark}</span>{p.label}{p.id==='mobile'?<span className="live-dot"/>:<span className="soon-dot"/>}</button>)}</nav><div className="sidebar-rule"/><div className="sidebar-heading">{route.platform==='mobile'?'MOBILE COMPONENTS':'COMPONENTS'}</div><nav className="component-nav" aria-label="컴포넌트">{route.platform==='mobile'?components.map(c=><a href={`#/mobile/${c.id}`} key={c.id} className={component.id===c.id?'active':''} aria-current={component.id===c.id?'page':undefined}>{c.name}<span>{String(components.indexOf(c)+1).padStart(2,'0')}</span></a>):['공통 셸','내비게이션','검색','설정','대화상자'].map(label=><div className="planned-nav" key={label}>{label}<span>예정</span></div>)}</nav><div className="sidebar-bottom"><span className="sidebar-mini-mark">w.</span><p>작은 조각에서<br/>일관된 경험으로.</p><small>WhiteSheep Game Studio</small></div></aside>
    <main id="main-content" tabIndex={-1} className="main-content"><div className="breadcrumb">Components <span>/</span> {platform.label} <span>/</span> {route.platform==='mobile'?component.english:'Overview'}</div>
      {route.platform==='mobile'?<><div className="page-heading"><div><div className="eyebrow">MOBILE COLLECTION <span>01—07</span></div><h1>{component.english}<span className="ready-badge"><i/>인터랙티브</span></h1><p>{component.description}</p></div></div>
        <div className="workspace-grid"><section className="preview-panel" aria-label="모바일 동작 예제"><div className="panel-top"><span><i className="status-dot"/> LIVE PREVIEW</span><button className="reset-button" onClick={reset}>↺ 초기화</button></div><div className="preview-controls"><label>기술<select aria-label="미리보기 기술" value={renderer} onChange={e=>setRenderer(e.target.value as 'react'|'flutter')}><option value="react">React</option><option value="flutter">Flutter</option></select></label><label>화면<select aria-label="예제 화면" value={component.id} onChange={e=>navigate(e.target.value as Screen)}>{components.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label><label>너비<select aria-label="데모 너비" value={demoSize} onChange={e=>setDemoSize(e.target.value)}><option value="390">390 px</option><option value="320">320 px</option><option value="430">430 px</option></select></label></div><div className="phone-stage"><div className="phone-frame" style={{width:`min(${demoSize}px, 100%)`}}><>{renderer==='react'?<MobileShell key={generation} screen={route.screen} onNavigate={navigate} searchProvider={search} supportProvider={support}/>:<iframe className="flutter-preview" title="Flutter 모바일 실행 예제" src={`${import.meta.env.BASE_URL}flutter-demo/?screen=${route.screen}&session=${generation}`}/>}</></div></div><div className="preview-caption"><span>직접 눌러서 확인해 보세요.</span><span>56px 헤더 · 48px 터치 영역</span></div><details hidden={renderer==='flutter'} className="scenario-controls" open={route.screen==='search'||route.screen==='support'}><summary>데모 상태 조절 <span>검색 · 광고 · 구매</span></summary><div><label>검색 상태<select aria-label="검색 상태" value={searchScenario} onChange={e=>setSearchScenario(e.target.value as SearchScenario)}><option value="auto">자동 (샘플 검색)</option><option value="loading">로딩 유지</option><option value="empty">빈 결과</option><option value="error">오류</option></select></label><label>광고·구매 결과<select aria-label="광고·구매 결과" value={supportScenario} onChange={e=>setSupportScenario(e.target.value as SupportScenario)}><option value="success">성공</option><option value="cancelled">취소</option><option value="error">실패</option></select></label></div><p>검색은 샘플 데이터, 광고·구매는 모의 서비스입니다.</p></details></section>
          <section className="implementation-panel" aria-label="구현 자료"><div className="panel-top"><span>BUILD WITH THIS</span><span className="plain-version">0.1.0</span></div><div className="detail-tabs" role="tablist" aria-label="구현 자료 보기">{([['overview','사용 안내'],['code','코드'],['spec','AI 구현 명세']] as const).map(([id,label])=><button id={`tab-${id}`} aria-controls="detail-panel" role="tab" aria-selected={tab===id} tabIndex={tab===id?0:-1} key={id} className={tab===id?'active':''} onClick={()=>setTab(id)} onKeyDown={e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const ids=['overview','code','spec'] as const;const next=ids[(ids.indexOf(tab)+(e.key==='ArrowRight'?1:2))%3];setTab(next);document.getElementById(`tab-${next}`)?.focus();}}>{label}</button>)}</div><div id="detail-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="detail-content">
            {tab==='overview'&&<><div className="detail-kicker">{component.name}</div><h2>모양부터 동작까지,<br/>바로 가져갈 수 있게.</h2><p className="detail-intro">시안을 체험하고, 프로젝트에 맞는 구현 자료를 가져가세요.</p><h3>이렇게 동작합니다</h3><ul className="behavior-list">{component.behavior.map((text,i)=><li key={text}><span>{String(i+1).padStart(2,'0')}</span>{text}</li>)}</ul><div className="design-metrics"><div><strong>24</strong><span>아이콘</span></div><div><strong>48</strong><span>터치 영역</span></div><div><strong>56</strong><span>헤더</span></div><div><strong>16</strong><span>본문 여백</span></div></div><div className="callout"><span className="callout-icon">i</span><p><strong>공통 구조, 앱별 콘텐츠</strong>앱 이름과 본문은 교체할 수 있습니다. 나머지 화면도 왼쪽 목록에서 확인하세요.</p></div></>}
            {tab==='code'&&<><div className="detail-kicker">SOURCE CODE</div><h2>실행에 필요한 파일을<br/>함께 제공합니다.</h2><p className="detail-intro">코드 복사에는 설치 방법·소스·SVG 자산이 모두 포함됩니다. ZIP으로 받으면 파일 구조가 유지됩니다.</p><CodePreview text={bundle?.text ?? '불러오는 중…'}/></>}
            {tab==='spec'&&<><div className="detail-kicker">FOR CODEX & CLAUDE</div><h2>요구사항을 설명하는<br/>시간을 줄이세요.</h2><p className="detail-intro">선택한 화면의 동작·상태·디자인 수치·완료 조건과 전체 구현 코드를 하나의 명세로 복사합니다.</p><CodePreview text={bundle?spec:'구현 소스를 불러오는 중…'}/></>}
            <div className="export-card"><label className="target-label" htmlFor="target">구현 기술</label><select id="target" value={target} onChange={e=>setTarget(e.target.value as Target)}><option value="react">React + TypeScript · 동작 구현</option><option value="flutter">Flutter · 앱 연결 패키지</option></select><p className="target-note">{target==='react'?'현재 데모와 동일한 구현 · 브라우저 테스트 완료 대상':'Flutter 3.47.8 · 분석·테스트·브라우저 실행 검증'}</p>{target==='flutter'&&<p className="validation-note">분석 · 위젯/Chrome 테스트 · Android debug 빌드 검증<br/><a href="https://github.com/whitesheep-game-studio/design-components/blob/main/examples/flutter/VERIFICATION.md" target="_blank" rel="noreferrer">검증 범위와 실제 앱 연결 안내 ↗</a></p>}<button className="primary-button" disabled={!bundle} onClick={()=>copy('spec')}><span>AI 구현 명세 복사</span><span>↗</span></button><div className="export-secondary"><button disabled={!bundle} onClick={()=>copy('code')}>코드 복사</button><a href={`${import.meta.env.BASE_URL}implementation/${target==='flutter'?'flutter-components':'react-starter'}.zip`} download>ZIP 다운로드 ↓</a></div>{loadError&&<p role="alert">{loadError} <button onClick={()=>setLoadRetry(n=>n+1)}>다시 시도</button></p>}<small>원본 디자인과 연결된 v0.1.0 명세</small></div>
          </div></section></div><section className="collection-footer"><div><div className="eyebrow">ONE SYSTEM, MANY SURFACES</div><h2>같은 원칙, 각 플랫폼에 맞는 경험.</h2></div><p>Web · Windows · macOS 컬렉션도<br/>같은 등록 구조로 확장할 수 있도록 준비했습니다.</p></section></>:<><div className="page-heading"><div><div className="eyebrow">{platform.label.toUpperCase()} COLLECTION</div><h1>{platform.label}<span className="planned-badge">준비 중</span></h1><p>{platform.note}</p></div></div><section className="platform-placeholder"><span className="placeholder-index">{platform.mark} / 04</span><div className="placeholder-graphic"><span/><span/><span/></div><h2>플랫폼에 맞는 경험을 준비합니다.</h2><p>{platform.note}<br/>현재는 페이지 구조와 컴포넌트 등록 기준을 마련했습니다.</p><button className="primary-button" onClick={()=>changePlatform('mobile')}>모바일 컴포넌트 체험하기 <span>↗</span></button></section><div className="planned-cards">{['공통 셸','내비게이션','검색','설정'].map((label,i)=><article key={label}><span>0{i+1}</span><h3>{label}</h3><p>동작 예제 / 상태 / 코드 / AI 구현 명세</p><small>구현 예정</small></article>)}</div></>}
      <footer className="site-footer"><span>© WhiteSheep Game Studio</span><span>Designed to be used.</span><a href="https://github.com/whitesheep-game-studio/design-components" target="_blank" rel="noreferrer">Source ↗</a></footer>
    </main><div className="catalog-toast" role="status" aria-live="polite">{notice}</div>
    {manualCopy&&<div className="copy-overlay"><section role="dialog" aria-modal="true" aria-labelledby="manual-title"><h2 id="manual-title">직접 복사</h2><p>아래 내용을 전체 선택해 복사하세요.</p><textarea aria-label="복사할 구현 자료" readOnly value={manualCopy} autoFocus onFocus={e=>e.target.select()}/><button className="primary-button" onClick={()=>setManualCopy('')}>닫기</button></section></div>}
  </>;
}
function CodePreview({text}:{text:string}) { return <details className="source-preview"><summary>전체 내용 미리보기 <span>{text.length.toLocaleString()}자</span></summary><pre tabIndex={0}>{text}</pre></details>; }
