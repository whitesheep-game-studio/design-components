import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { copyText } from './clipboard';
import { guideText, messages } from './i18n';
import type { Locale } from './i18n';
import { createMockSearch, createMockSupport } from './services';
import type { SearchItem, SearchProvider, SupportProvider } from './services';
import './mobile.css';

export type Screen = 'home' | 'menu' | 'search' | 'settings' | 'support' | 'guide' | 'about' | 'glossary' | 'bookmarks' | 'quiz' | 'sources' | 'licenses' | 'privacy';
export const screens: Screen[] = ['home','menu','search','settings','support','guide','about','glossary','bookmarks','quiz','sources','licenses','privacy'];
export type MobileShellProps = {
  appTitle?: string;
  content?: ReactNode;
  screen?: Screen;
  onNavigate?: (screen: Screen) => void;
  searchProvider?: SearchProvider;
  supportProvider?: SupportProvider;
  storageKey?: string;
};
type Preferences = { language: 'system' | Locale; theme: 'system' | 'light' | 'dark' };
const defaults: Preferences = { language:'system', theme:'system' };
const mockSearch = createMockSearch();
const mockSupport = createMockSupport();
function readPreferences(key: string): Preferences {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? '{}');
    return { language: ['ko','en','ja','system'].includes(data.language) ? data.language : 'system', theme: ['system','light','dark'].includes(data.theme) ? data.theme : 'system' };
  } catch { return defaults; }
}
export function Icon({ name, small = false, large = false }: { name: string; small?: boolean; large?: boolean }) {
  return <span aria-hidden="true" className={`mobile-icon${small ? ' small' : ''}${large ? ' large' : ''}`}><img src={`${import.meta.env.BASE_URL}assets/icons/${name}.svg`} alt="" width="24" height="24" draggable="false" /></span>;
}
function Modal({ title, onClose, children, restoreFocus }: { title: string; onClose: () => void; children: ReactNode; restoreFocus?: HTMLElement | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEffect(() => {
    const previous = restoreFocus ?? document.activeElement as HTMLElement | null;
    const root = ref.current!;
    root.querySelector<HTMLElement>('button,input,[tabindex="0"]')?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); }
      if (e.key !== 'Tab') return;
      const elements = Array.from(root.querySelectorAll<HTMLElement>('button:not(:disabled),input,a[href],[tabindex="0"]'));
      const first = elements[0], last = elements.at(-1);
      if (!root.contains(document.activeElement)) { e.preventDefault(); first?.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', trap, true);
    return () => { document.removeEventListener('keydown', trap, true); if (previous?.isConnected) previous.focus(); };
    // onClose intentionally read once per modal mount; all callers close the current modal.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <div className="mobile-modal-scrim" onClick={onClose}><div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} className="mobile-modal" onClick={e => e.stopPropagation()}><h3 id={titleId}>{title}</h3>{children}</div></div>;
}
export function MobileShell({ appTitle = '칸지결', content, screen: controlled, onNavigate, searchProvider = mockSearch, supportProvider = mockSupport, storageKey = 'whitesheep.mobile.preferences.v1' }: MobileShellProps) {
  const [internalScreen, setInternalScreen] = useState<Screen>('home');
  const screen = controlled ?? internalScreen;
  const navigate = (next: Screen) => { setInternalScreen(next); onNavigate?.(next); };
  const [preferences, setPreferences] = useState(() => readPreferences(storageKey));
  const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
  const locale: Locale = preferences.language === 'system' ? (navigator.language.startsWith('ja') ? 'ja' : navigator.language.startsWith('ko') ? 'ko' : 'en') : preferences.language;
  const t = messages[locale];
  const dark = preferences.theme === 'dark' || (preferences.theme === 'system' && systemDark);
  const [toast, setToast] = useState('');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);
  const [searchState, setSearchState] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const [retry, setRetry] = useState(0);
  const [selected, setSelected] = useState<SearchItem | null>(null);
  const [product, setProduct] = useState<string | null>(null);
  const [purchaseState, setPurchaseState] = useState<'idle'|'processing'|'success'|'cancelled'|'error'>('idle');
  const supportAbort = useRef<AbortController | null>(null);
  const modalTrigger = useRef<HTMLElement | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const searchId = useId();
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(preferences)); } catch { /* Private browsing: preferences still work for this session. */ }
  }, [preferences, storageKey]);
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    const listener = () => setSystemDark(media.matches);
    media.addEventListener('change', listener); return () => media.removeEventListener('change', listener);
  }, []);
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 3000); return () => clearTimeout(timer); }, [toast]);
  useEffect(() => {
    supportAbort.current?.abort(); setProduct(null); setPurchaseState('idle'); setSelected(null);
    body.current?.scrollTo(0, 0);
    // Focus stays in the demo when navigating using its controls.
    if (viewport.current?.contains(document.activeElement) && screen !== 'menu') viewport.current?.querySelector<HTMLElement>('header button')?.focus();
  }, [screen]);
  useEffect(() => () => supportAbort.current?.abort(), []);
  useEffect(() => {
    if (screen !== 'menu') return;
    const previous = menuButton.current;
    const root = drawer.current!;
    root.querySelector('button')?.focus();
    return () => { if (previous?.isConnected) previous.focus(); };
  }, [screen]);
  useEffect(() => {
    if (screen !== 'search' || !query.trim()) { setSearchState('idle'); setResults([]); return; }
    const controller = new AbortController();
    setSearchState('loading');
    const timer = setTimeout(() => searchProvider(query, controller.signal).then(items => {
      if (!controller.signal.aborted) { setResults(items); setSearchState('success'); }
    }).catch(() => { if (!controller.signal.aborted) setSearchState('error'); }), 200);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query, searchProvider, screen, retry]);
  const back = () => {
    if (product) { supportAbort.current?.abort(); setProduct(null); return; }
    if (selected) { setSelected(null); return; }
    navigate(['support','guide','about'].includes(screen) ? 'settings' : ['sources','licenses','privacy'].includes(screen) ? 'about' : 'home');
  };
  const copy = async (value: string) => { try { await copyText(value); setToast(t.copied); } catch (error) { setToast((error as Error).message); } };
  const startProduct = (label: string) => { modalTrigger.current = document.activeElement as HTMLElement; setProduct(label); setPurchaseState('idle'); };
  const runProduct = async () => {
    supportAbort.current?.abort(); const controller = new AbortController(); supportAbort.current = controller;
    setPurchaseState('processing');
    try { const result = await supportProvider(product!, controller.signal); if (!controller.signal.aborted) setPurchaseState(result); }
    catch { if (!controller.signal.aborted) setPurchaseState('error'); }
  };
  const row = (label: string, icon: string | null, next: Screen, chevron = true) => <button className="mobile-row" onClick={() => navigate(next)}>{icon && <Icon name={icon} />}<span>{label}</span>{chevron && <Icon name="chevron_right" />}</button>;
  const title = ({ settings:t.settings, support:t.support, guide:t.guide, about:t.about, glossary:t.glossary, bookmarks:t.bookmarks, quiz:t.quiz, sources:t.sources, licenses:t.licenses, privacy:t.privacy } as Partial<Record<Screen,string>>)[screen] ?? appTitle;
  const isHome = screen === 'home' || screen === 'menu';
  return <div ref={viewport} className={`mobile-shell${dark ? ' is-dark' : ''}`} lang={locale} data-screen={screen} onKeyDown={e => {
    if (e.key === 'Escape' && screen !== 'home') { e.preventDefault(); back(); }
    if (screen === 'menu' && !product && e.key === 'Tab') {
      const buttons = drawer.current?.querySelectorAll<HTMLButtonElement>('button');
      if (!buttons?.length) return;
      if (e.shiftKey && document.activeElement === buttons[0]) { e.preventDefault(); buttons[buttons.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === buttons[buttons.length - 1]) { e.preventDefault(); buttons[0].focus(); }
    }
  }}>
    <div className="mobile-main" inert={screen === 'menu' || !!product || !!selected}>
      <div className="mobile-top-safe" />
      <header className="mobile-header">
        {isHome ? <><button ref={menuButton} className="mobile-icon-button leading" aria-label={t.menu} aria-expanded={screen === 'menu'} onClick={() => navigate('menu')}><Icon name="menu" /></button><h2 className="mobile-app-title">{appTitle}</h2><button className="mobile-icon-button" aria-label={t.search} onClick={() => navigate('search')}><Icon name="search" /></button><button className="mobile-icon-button" aria-label={t.settings} onClick={() => navigate('settings')}><Icon name="settings_outlined" /></button></> : <><button className="mobile-icon-button leading" aria-label={t.back} onClick={back}><Icon name="arrow_back" /></button>{screen === 'search' ? <><label className="sr-only" htmlFor={searchId}>{t.search}</label><input id={searchId} className="mobile-search-input" value={query} placeholder={t.placeholder} onChange={e => setQuery(e.target.value)} autoComplete="off" type="search"/>{query && <button className="mobile-icon-button clear" aria-label={t.clear} onClick={() => setQuery('')}>×</button>}</> : <h2>{title}</h2>}</>}
      </header>
      <div ref={body} className={`mobile-body body-${screen}`}>
        {isHome && (content ?? <div className="mobile-content-slot"><strong>{t.content}</strong><span>{t.contentHint}</span></div>)}
        {screen === 'search' && <><div role="status" className={`mobile-search-status ${searchState === 'idle' ? 'idle' : ''}`}>
          {searchState === 'idle' && <p>{t.searchHint}</p>}
          {searchState === 'loading' && <p>{t.loading}</p>}
          {searchState === 'error' && <><p>{t.error}</p><button className="mobile-text-button" onClick={() => setRetry(n => n + 1)}>{t.retry}</button></>}
          {searchState === 'success' && !results.length && <p>{t.empty}</p>}
        </div>{searchState === 'success' && !!results.length && <><p className="mobile-sample-note">{t.resultHint}</p>{results.map(item => <button className="mobile-search-result" key={item.id} onClick={() => setSelected(item)}><strong>{item.character}</strong><span>{item.meaning}<small>{item.reading}</small></span><Icon name="chevron_right" /></button>)}</>}</>}
        {screen === 'settings' && <><div className="mobile-app-settings"><fieldset><legend>{t.language}</legend>{([['system',t.system],['ko','한국어'],['ja','日本語'],['en','English']] as const).map(([value,label]) => <label className={`mobile-radio ${preferences.language === value ? 'selected' : ''}`} key={value}><input type="radio" name={`${searchId}-language`} value={value} checked={preferences.language === value} onChange={() => setPreferences(p => ({...p,language:value}))}/><Icon name={preferences.language === value ? 'radio_button_checked' : 'radio_button_unchecked'} /><span>{label}</span></label>)}</fieldset><hr/><fieldset><legend>{t.theme}</legend>{([['system',t.system],['light',t.light],['dark',t.dark]] as const).map(([value,label]) => <label className={`mobile-radio ${preferences.theme === value ? 'selected' : ''}`} key={value}><input type="radio" name={`${searchId}-theme`} value={value} checked={preferences.theme === value} onChange={() => setPreferences(p => ({...p,theme:value}))}/><Icon name={preferences.theme === value ? 'radio_button_checked' : 'radio_button_unchecked'} /><span>{label}</span></label>)}</fieldset><div className="mobile-settings-slot">{t.appSettings}</div></div><nav className="mobile-common-settings" aria-label={t.settings}><hr/>{row(t.support,'favorite_outline','support')}{row(t.guide,'help_outline','guide')}{row(t.about,'info_outline','about')}</nav></>}
        {screen === 'support' && <div className="mobile-support-content"><div className="mobile-support-hero"><span className="mobile-heart"><Icon name="favorite_outline" large /></span><h3>{appTitle}</h3><p>{t.intro}</p></div><h4>{t.focus}</h4>{[[t.lifetime,t.lifetimeHint,'block_outlined'],[t.reward,t.rewardHint,'ondemand_video_outlined']].map(([label,hint,icon]) => <button key={label} className="mobile-product" onClick={() => startProduct(label)}><Icon name={icon}/><span>{label}<small>{hint}</small></span></button>)}<h4>{t.give}</h4>{[[t.coffee,'coffee_outlined'],[t.book,'menu_book_outlined'],[t.heart,'favorite_outline']].map(([label,icon]) => <button key={label} className="mobile-product" onClick={() => startProduct(label)}><Icon name={icon}/><span>{label}</span></button>)}<div className="mobile-restore"><button className="mobile-text-button" onClick={() => startProduct(t.restore)}><Icon name="restore" small/>{t.restore}</button></div><hr/><p className="mobile-support-foot">{t.supportFoot}</p><p className="mobile-support-foot">{t.demo}</p></div>}
        {screen === 'guide' && <article className="mobile-guide">{guideText[locale].map(text => <p key={text}>{text}</p>)}</article>}
        {screen === 'about' && <article className="mobile-about"><h3>{appTitle}</h3><p>{t.appDescription}</p><p>{t.developer} · WhiteSheep Game Studio</p><p>{t.operator} · 초록지붕이층집</p><p>{t.contact} · whitesheep0601@gmail.com</p><button className="mobile-text-button" onClick={() => copy('whitesheep0601@gmail.com')}><Icon name="copy_outlined" small/>{t.email}</button><button className="mobile-text-button" onClick={() => copy('https://github.com/whitesheep-game-studio')}><Icon name="copy_outlined" small/>{t.homepage}</button><div className="mobile-version"><p>{t.version} 1.2.0 (26120702)</p><p>{t.contentVersion} 1.0.7.kj01</p></div><hr/>{row(t.sources,null,'sources')}{row(t.licenses,null,'licenses')}{row(t.privacy,null,'privacy')}<hr/><h4>{t.data}</h4><hr/><h4>{t.reportTitle}</h4><p>{t.reportHint}</p><button className="mobile-text-button" onClick={() => copy(`칸지결 콘텐츠 오류 제보\n앱 버전: 1.2.0 (26120702)\n콘텐츠 버전: 1.0.7.kj01\n한자 ID: 미선택 (컴포넌트 데모)\n내용: `)}><Icon name="copy_outlined" small/>{t.report}</button></article>}
        {['glossary','bookmarks','quiz'].includes(screen) && <div className="mobile-placeholder"><Icon name={screen === 'glossary' ? 'menu_book_outlined' : screen === 'quiz' ? 'quiz_outlined' : 'bookmarks_outlined'}/><h3>{title}</h3><p>{t.sampleHint}</p><button className="mobile-text-button" onClick={() => navigate('home')}>{t.back}</button></div>}
        {['sources','licenses','privacy'].includes(screen) && <article className="mobile-legal"><h3>{title}</h3>{screen === 'sources' && <><p>이 카탈로그의 검색 결과는 愛·山·人 세 개의 샘플 데이터입니다. 실제 학습 콘텐츠나 사전 데이터는 포함하지 않습니다.</p><a href="https://github.com/whitesheep-game-studio/design-components" target="_blank" rel="noreferrer">컴포넌트 소스 보기 ↗</a></>}{screen === 'licenses' && <><p>React · MIT License</p><p>Material Icons · Apache License 2.0</p><p>Noto Sans KR · SIL Open Font License 1.1</p><a href={`${import.meta.env.BASE_URL}THIRD_PARTY_NOTICES.txt`} target="_blank" rel="noreferrer">라이선스 전문과 고지 보기 ↗</a></>}{screen === 'privacy' && <><p>이 데모는 언어·테마 선택만 브라우저의 로컬 저장소에 보관합니다. 검색은 샘플 데이터로 이 브라우저에서 처리하며, 결제·광고·메일 전송은 실행하지 않습니다.</p><p>클립보드에는 복사 버튼을 누른 내용만 기록합니다. 저장 설정은 카탈로그의 초기화 버튼으로 삭제할 수 있습니다.</p><p>정적 사이트는 GitHub Pages에서 제공되며 호스팅 요청에는 GitHub의 개인정보 처리방침이 적용됩니다.</p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">GitHub 개인정보 처리방침 ↗</a></>}</article>}
      </div>
      <div className="mobile-bottom-safe"><span/></div>
    </div>
    {screen === 'menu' && <><button className="mobile-drawer-scrim" aria-label={t.close} onClick={() => navigate('home')} tabIndex={-1} inert={!!product}/><div ref={drawer} role="dialog" aria-modal="true" aria-label={t.menu} className="mobile-drawer" inert={!!product}><div className="mobile-top-safe"/><h3>{appTitle}</h3>{row(t.glossary,'menu_book_outlined','glossary',false)}{row(t.bookmarks,'bookmarks_outlined','bookmarks',false)}{row(t.quiz,'quiz_outlined','quiz',false)}<hr/><button className="mobile-row reward-row" onClick={() => startProduct(t.reward)}><Icon name="ondemand_video_outlined"/><span>{t.reward}</span></button></div></>}
    {selected && <Modal title={selected.character} onClose={() => setSelected(null)}><p>{selected.meaning}</p><p>{selected.reading}</p><p className="mobile-sample-note">{t.resultHint}</p><button className="mobile-text-button" onClick={() => setSelected(null)}>{t.dismiss}</button></Modal>}
    {product && <Modal title={product} restoreFocus={modalTrigger.current} onClose={() => { supportAbort.current?.abort(); setProduct(null); }}><p>{t.demo}</p><p role="status">{purchaseState === 'processing' ? t.processing : purchaseState === 'success' ? t.success : purchaseState === 'cancelled' ? t.cancelled : purchaseState === 'error' ? t.failed : ''}</p><div className="mobile-modal-actions">{(purchaseState === 'idle' || purchaseState === 'error') && <button className="mobile-filled-button" onClick={runProduct}>{purchaseState === 'error' ? t.retry : t.confirm}</button>}<button className="mobile-text-button" onClick={() => { supportAbort.current?.abort(); setProduct(null); }}>{purchaseState === 'idle' || purchaseState === 'processing' ? t.cancel : t.close}</button></div></Modal>}
    <div className="mobile-toast" role="status" aria-live="polite">{toast}</div>
  </div>;
}
