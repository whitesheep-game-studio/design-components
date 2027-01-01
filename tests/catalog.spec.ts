import { test, expect } from '@playwright/test';
test.beforeEach(async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async(text:string)=>{(window as unknown as {copiedText:string}).copiedText=text;}}});
  });
  await page.goto('#/mobile/home');
});
test('shell follows reference geometry and uses original local icons',async({page})=>{
  const shell=page.locator('.mobile-shell');
  await expect(shell).toHaveAttribute('lang','ko');
  expect(await shell.evaluate(el=>Math.round(el.getBoundingClientRect().height))).toBe(844);
  expect(await page.locator('.mobile-header').evaluate(el=>el.getBoundingClientRect().height)).toBe(56);
  expect(await page.locator('.mobile-icon-button').first().evaluate(el=>el.getBoundingClientRect().height)).toBe(48);
  expect(await shell.evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgb(246, 245, 239)');
  await expect(shell.getByText('콘텐츠 영역',{exact:true})).toBeVisible();
  for(const img of await shell.locator('img').all()) {
    expect(await img.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===24)).toBeTruthy();
    expect(await img.getAttribute('src')).toContain('/design-components/assets/icons/');
    expect(await img.evaluate(el=>Math.round(el.getBoundingClientRect().width))).toBe(24);
  }
  await page.screenshot({path:'/tmp/catalog-desktop.png',fullPage:true});
  await shell.screenshot({path:'/tmp/mobile-home.png'});
});
test('drawer traps focus, closes, and navigates to sample screens',async({page})=>{
  const shell=page.locator('.mobile-shell');
  await shell.getByRole('button',{name:'메뉴',exact:true}).click();
  const drawer=shell.getByRole('dialog',{name:'메뉴',exact:true});
  await expect(drawer).toBeVisible();
  expect(await drawer.evaluate(el=>el.getBoundingClientRect().width)).toBe(288);
  await expect(drawer.getByRole('button',{name:'용어집',exact:true})).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(drawer.getByRole('button',{name:'광고 보고 24시간 광고 제거'})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(shell.getByRole('button',{name:'메뉴',exact:true})).toBeFocused();
  await shell.getByRole('button',{name:'메뉴',exact:true}).click();
  await drawer.getByRole('button',{name:'북마크',exact:true}).click();
  await expect(shell).toHaveAttribute('data-screen','bookmarks');
  await page.goBack();
  await expect(drawer).toBeVisible();
  await shell.getByRole('button',{name:'닫기',exact:true}).click({position:{x:350,y:400},force:true});
  await expect(shell).toHaveAttribute('data-screen','home');
});
test('search handles results, stale input, empty state and failure recovery',async({page})=>{
  const shell=page.locator('.mobile-shell');
  await shell.getByRole('button',{name:'검색',exact:true}).click();
  const input=shell.getByRole('searchbox',{name:'검색',exact:true});
  await input.fill('愛');
  await expect(shell.getByRole('button',{name:/愛 사랑 애/})).toBeVisible();
  await shell.getByRole('button',{name:/愛 사랑 애/}).click();
  await expect(shell.getByRole('dialog',{name:'愛'})).toBeVisible();
  await shell.getByRole('button',{name:'결과 닫기'}).click();
  await input.fill('ai'); await input.fill('山');
  await expect(shell.getByRole('button',{name:/山 메 산/})).toBeVisible();
  await expect(shell.getByRole('button',{name:/愛 사랑 애/})).toHaveCount(0);
  await input.fill('없는 데이터');
  await expect(shell.getByText('검색 결과가 없어요.')).toBeVisible();
  await input.fill('愛'); await page.getByLabel('검색 상태',{exact:true}).selectOption('error');
  await expect(shell.getByText('검색에 실패했어요.')).toBeVisible();
  await shell.getByRole('button',{name:'다시 시도'}).click();
  await expect(shell.getByText('검색에 실패했어요.')).toBeVisible();
  await page.getByLabel('검색 상태',{exact:true}).selectOption('auto');
  await expect(shell.getByRole('button',{name:/愛 사랑 애/})).toBeVisible();
  await shell.getByRole('button',{name:'검색어 지우기'}).click();
  await expect(input).toHaveValue('');
  await expect(shell.getByText(/한자\(愛\)/)).toBeVisible();
});
test('language, theme, system changes and reset persist correctly',async({page})=>{
  const shell=page.locator('.mobile-shell');
  await shell.getByRole('button',{name:'설정',exact:true}).click();
  await shell.getByRole('radio',{name:'English',exact:true}).check();
  await shell.getByRole('radio',{name:'Dark',exact:true}).check();
  await expect(shell).toHaveClass(/is-dark/);
  await page.reload();
  await expect(shell).toHaveAttribute('lang','en');
  await expect(shell.getByRole('radio',{name:'Dark',exact:true})).toBeChecked();
  await shell.getByRole('radio',{name:'Follow system',exact:true}).last().check();
  await page.emulateMedia({colorScheme:'light'}); await expect(shell).not.toHaveClass(/is-dark/);
  await page.emulateMedia({colorScheme:'dark'}); await expect(shell).toHaveClass(/is-dark/);
  await page.getByRole('button',{name:'↺ 초기화'}).click();
  await expect(shell).toHaveAttribute('lang','ko');
  await expect(shell).toHaveAttribute('data-screen','home');
});
test('support demos success, cancellation, error and restoration without payments',async({page})=>{
  await page.goto('#/mobile/support');
  const shell=page.locator('.mobile-shell');
  await shell.getByRole('button',{name:'커피 한 잔',exact:true}).click();
  await shell.getByRole('button',{name:'데모 실행'}).click();
  await expect(shell.getByText('처리 중…')).toBeVisible();
  await expect(shell.getByText('완료했어요. (데모)')).toBeVisible();
  await shell.getByRole('button',{name:'닫기',exact:true}).click();
  await page.getByLabel('광고·구매 결과',{exact:true}).selectOption('cancelled');
  await shell.getByRole('button',{name:'책 한 권',exact:true}).click();
  await shell.getByRole('button',{name:'데모 실행'}).click();
  await expect(shell.getByText('취소했어요. (데모)')).toBeVisible();
  await shell.getByRole('button',{name:'닫기',exact:true}).click();
  await page.getByLabel('광고·구매 결과',{exact:true}).selectOption('error');
  await shell.getByRole('button',{name:'구매 복원',exact:true}).click();
  await shell.getByRole('button',{name:'데모 실행'}).click();
  await expect(shell.getByText('처리하지 못했어요. 다시 시도해 주세요.')).toBeVisible();
  await shell.getByRole('button',{name:'다시 시도',exact:true}).click();
  await expect(shell.getByText('처리 중…')).toBeVisible();
  await shell.getByRole('button',{name:'취소',exact:true}).click();
  await expect(shell.getByRole('dialog')).toHaveCount(0);
});
test('drawer reward modal closes before drawer with Escape',async({page})=>{
  const shell=page.locator('.mobile-shell');
  await shell.getByRole('button',{name:'메뉴',exact:true}).click();
  await shell.getByRole('button',{name:'광고 보고 24시간 광고 제거'}).click();
  await shell.getByRole('button',{name:'데모 실행'}).click();
  await page.keyboard.press('Escape');
  await expect(shell.getByRole('dialog',{name:'메뉴',exact:true})).toBeVisible();
  await expect(shell.getByRole('dialog')).toHaveCount(1);
});
test('about copies contact and report and opens actual demo information',async({page})=>{
  await page.goto('#/mobile/about'); const shell=page.locator('.mobile-shell');
  await shell.getByRole('button',{name:'문의 이메일 복사'}).click();
  expect(await page.evaluate(()=> (window as unknown as {copiedText:string}).copiedText)).toBe('whitesheep0601@gmail.com');
  await expect(shell.getByText('복사했어요.')).toBeVisible();
  await shell.getByRole('button',{name:'제보 내용 복사'}).click();
  expect(await page.evaluate(()=> (window as unknown as {copiedText:string}).copiedText)).toContain('한자 ID: 미선택');
  await shell.getByRole('button',{name:'개인정보 처리 안내',exact:true}).click();
  await expect(shell.getByText(/언어·테마 선택만/)).toBeVisible();
  await shell.getByRole('button',{name:'뒤로가기',exact:true}).click();
  await expect(shell).toHaveAttribute('data-screen','about');
});
test('code and AI spec copies contain complete files, dependencies, original SVG and selected node',async({page})=>{
  await page.goto('#/mobile/search');
  await expect(page.getByRole('button',{name:'AI 구현 명세 복사'})).toBeEnabled();
  await page.getByRole('button',{name:'AI 구현 명세 복사'}).click();
  const text=await page.evaluate(()=> (window as unknown as {copiedText:string}).copiedText);
  for(const expected of ['Search','package.json','src/mobile/MobileShell.tsx','public/assets/icons/menu.svg','AbortSignal','npm install','상호작용']) expect(text).toContain(expected);
  await page.getByRole('button',{name:'코드 복사',exact:true}).click();
  expect(await page.evaluate(()=> (window as unknown as {copiedText:string}).copiedText)).toContain('===== FILE:');
  const download=page.waitForEvent('download'); await page.getByRole('link',{name:'ZIP 다운로드 ↓'}).click();
  expect((await download).suggestedFilename()).toBe('react-starter.zip');
  await page.getByLabel('구현 기술').selectOption('flutter');
  await expect(page.getByText('Flutter 3.50.3 · 분석·테스트·브라우저 실행 검증',{exact:true})).toBeVisible();
  await expect(page.getByRole('button',{name:'AI 구현 명세 복사'})).toBeEnabled();
  await page.getByRole('button',{name:'AI 구현 명세 복사'}).click();
  expect(await page.evaluate(()=> (window as unknown as {copiedText:string}).copiedText)).toContain('lib/whitesheep_mobile_components.dart');
});
test('small screen has no document overflow and all reference screens remain scrollable',async({page})=>{
  await page.setViewportSize({width:375,height:812});
  for(const screen of ['home','menu','search','settings','support','guide','about']) {
    await page.goto(`#/mobile/${screen}`);
    const shell=page.locator('.mobile-shell');
    await expect(shell).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
    if(screen==='settings') { await shell.getByRole('button',{name:'앱 정보',exact:true}).scrollIntoViewIfNeeded(); await expect(shell.getByRole('button',{name:'앱 정보',exact:true})).toBeVisible(); }
    if(screen==='guide') expect(await page.locator('.mobile-body').evaluate(el=>el.scrollHeight>el.clientHeight)).toBeTruthy();
  }
  await page.screenshot({path:'/tmp/catalog-mobile.png',fullPage:true});
});
test('platform galleries and detail routes survive refresh',async({page})=>{
  // 묶음마다 링크를 하나씩 열어서, 묶음이 늘수록 오래 걸린다.
  test.setTimeout(90_000);
  await page.goto('#/');
  await expect(page.locator('.collections section')).toHaveCount(4);
  for(const [platform,count] of Object.entries({web:1214,mobile:1211,windows:1156,macos:1153})){
    await page.goto('#/'+platform+'/overview');
    await expect(page.locator('.shelf article.tile')).toHaveCount(count);
    await page.locator('.tile a').first().click();
    await page.reload();
    await expect(page.locator('.stage .kit-view')).toBeVisible();
    await page.getByLabel('다크 모드').check();
    await expect(page.locator('.stage .kit-view')).toHaveAttribute('data-theme','dark');
  }
});
test('kit exports and sidebar search',async({page})=>{
  await page.goto('#/web/overview');
  await page.getByLabel('컴포넌트 찾기').fill('accordion');
  await page.locator('.component-nav a').click();
  await page.getByLabel('구현 기술').selectOption('Vue');
  await page.getByRole('button',{name:'AI 구현 명세 복사'}).click();
  const text=await page.evaluate(()=> (window as unknown as {copiedText:string}).copiedText);
  for(const value of ['Vue','ws/web/Accordion.tsx','ws/Icon.tsx','ws/tokens.css','Example.tsx']) expect(text).toContain(value);
  expect(text).not.toContain("from './icons.generated'");
  const download=page.waitForEvent('download');
  await page.getByRole('link',{name:/ZIP 다운로드/}).click();
  expect((await download).suggestedFilename()).toBe('web-accordion.zip');
});
test('mobile overlay supports keyboard cancellation and restores focus',async({page})=>{
  await page.goto('#/mobile/confirm');
  const trigger=page.locator('.stage button').first();
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});
test('broken storage and denied clipboard fail gracefully',async({page})=>{
  await page.evaluate(()=>localStorage.setItem('whitesheep.mobile.preferences.v1','{broken'));
  await page.reload(); await expect(page.locator('.mobile-shell')).toHaveAttribute('lang','ko');
  await page.evaluate(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw new Error('Denied');}}});
    document.execCommand=()=>false;
  });
  await page.getByRole('button',{name:'코드 복사',exact:true}).click();
  await expect(page.getByRole('dialog',{name:'직접 복사'})).toBeVisible();
  await expect(page.getByRole('textbox',{name:'복사할 구현 자료'})).toHaveValue(/MobileShell/);
});

test('catalog text grows by 3px while component typography is unchanged and scroll tracks stay hidden',async({page})=>{
  const size=(selector:string)=>page.locator(selector).first().evaluate(el=>getComputedStyle(el).fontSize);
  expect(await size('.detail-intro')).toBe('14px');
  expect(await size('.component-nav a')).toBe('15px');
  expect(await size('.mobile-app-title')).toBe('22px');
  expect(await size('.mobile-shell')).toBe('16px');
  await expect(page.locator('a[href*="figma.com"]')).toHaveCount(0);
  expect(await page.locator('.mobile-body').evaluate(el=>getComputedStyle(el).scrollbarWidth)).toBe('none');
});

test('embedded release Flutter app renders and updates its real settings',async({page})=>{
  test.setTimeout(60000);
  const failures:string[]=[];page.on('pageerror',error=>failures.push(error.message));
  await page.getByLabel('미리보기 기술',{exact:true}).selectOption('flutter');
  const iframe=page.locator('iframe[title="Flutter 모바일 실행 예제"]');await expect(iframe).toBeVisible();
  const frame=page.frameLocator('iframe[title="Flutter 모바일 실행 예제"]');
  await frame.locator('flt-semantics-placeholder').waitFor({timeout:45000});
  await frame.locator('flt-semantics-placeholder').evaluate(el=>el.dispatchEvent(new Event('click',{bubbles:true})));
  await expect(frame.getByRole('button',{name:'설정',exact:true})).toBeVisible({timeout:30000});
  await frame.getByRole('button',{name:'설정',exact:true}).click();
  await expect(frame.getByRole('heading',{name:'설정',exact:true})).toBeVisible();
  await frame.getByRole('radio',{name:'English',exact:true}).click();
  await expect(frame.getByRole('heading',{name:'Settings',exact:true})).toBeVisible();
  await frame.getByRole('radio',{name:'Dark',exact:true}).click();
  await expect(frame.getByRole('radio',{name:'Dark',exact:true})).toBeChecked();
  await page.screenshot({path:'/tmp/flutter-catalog.png',fullPage:true});
  expect(failures).toEqual([]);
});

test('glossary is the first drawer destination and survives reload', async ({page}) => {
  const shell = page.locator('.mobile-shell');
  await shell.getByRole('button', {name:'메뉴', exact:true}).click();
  const drawer = shell.getByRole('dialog', {name:'메뉴', exact:true});
  const first = drawer.getByRole('button').first();
  await expect(first).toHaveText('용어집');
  await expect(first.locator('img')).toHaveAttribute('src', /menu_book_outlined\.svg$/);
  await first.click();
  await expect(shell).toHaveAttribute('data-screen', 'glossary');
  await expect(shell.getByRole('heading', {name:'용어집', exact:true}).first()).toBeVisible();
  await page.reload();
  await expect(shell).toHaveAttribute('data-screen', 'glossary');
  await shell.locator('header').getByRole('button', {name:'뒤로가기', exact:true}).click();
  await expect(shell).toHaveAttribute('data-screen', 'home');
});

test('home links to the Flutter widget gallery build', async ({ page }) => {
  await page.goto('./');
  const links = page.getByRole('region', { name: 'Flutter 위젯 갤러리' }).getByRole('link');
  await expect(links).toHaveCount(140);
  await expect(links.first()).toHaveAttribute('href', /flutter-gallery\/\?group=basic$/);
  const res = await page.request.get('flutter-gallery/');
  expect(res.ok()).toBeTruthy();
  expect(await res.text()).toContain('<base href="/design-components/flutter-gallery/">');
});

test('home links to the Godot widget gallery build', async ({ page }) => {
  await page.goto('./');
  const links = page.getByRole('region', { name: 'Godot 위젯 갤러리' }).getByRole('link');
  await expect(links).toHaveCount(140);
  await expect(links.last()).toHaveAttribute('href', /godot-gallery\/\?group=greengrocer$/);
  const res = await page.request.get('godot-gallery/');
  expect(res.ok()).toBeTruthy();
  expect(await res.text()).toContain('index.wasm');
});
