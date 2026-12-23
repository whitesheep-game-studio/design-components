import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

// WSDS 1.7.0 유동 동작. 끌기 세기·저항·되잡기와 끌지 않는 대체 수단을 확인한다.
const open = async (page: Page, id: string, platform = 'mobile') => {
  await page.goto(`#/${platform}/${id}`);
  return page.locator('.stage .kit-view');
};
const shift = (el: Locator, axis: 'e' | 'f') => el.evaluate((node, key) => new DOMMatrix(getComputedStyle(node).transform)[key as 'e' | 'f'], axis);
const settled = async (el: Locator, axis: 'e' | 'f') => {
  let last = NaN;
  await expect.poll(async () => { const now = await shift(el, axis); const same = now === last; last = now; return same; }, { intervals: [120] }).toBe(true);
  return last;
};
/** 시각을 직접 넣어 기계 속도와 상관없이 같은 빠르기로 끈다. hold 는 놓기 전 멈춘 시간. */
const drag = (el: Locator, dx: number, dy: number, ms: number, { hold = 0, release = true } = {}) =>
  el.evaluate((node, o) => {
    const box = node.getBoundingClientRect();
    const x = box.x + box.width / 2;
    const y = box.y + 20;
    node.setPointerCapture = () => {};
    const t0 = performance.now();
    const fire = (type: string, k: number, t: number) => {
      const e = new PointerEvent(type, { bubbles: true, cancelable: true, isPrimary: true, pointerId: 7, button: 0, clientX: x + o.dx * k, clientY: y + o.dy * k });
      Object.defineProperty(e, 'timeStamp', { value: t0 + t });
      node.dispatchEvent(e);
    };
    fire('pointerdown', 0, 0);
    for (let i = 1; i <= 10; i++) fire('pointermove', i / 10, (o.ms * i) / 10);
    if (o.release) fire('pointerup', 1, o.ms + o.hold);
  }, { dx, dy, ms, hold, release });

test('detent sheet follows a flick, returns from a slow short drag and has button and keys', async ({ page }) => {
  const v = await open(page, 'detent-sheet');
  const sheet = v.locator('.fl-sheet');
  const head = v.locator('.fl-sheet-head');
  await expect(sheet).toHaveAttribute('data-level', '1');
  const middle = await settled(sheet, 'f');
  await drag(head, 0, -60, 600, { hold: 200 });
  await expect(sheet).toHaveAttribute('data-level', '1');
  expect(await settled(sheet, 'f')).toBe(middle);
  await drag(head, 0, -60, 60);
  await expect(sheet).toHaveAttribute('data-level', '2');
  expect(await settled(sheet, 'f')).toBe(0);
  // 맨 위에서 더 끌면 손보다 덜 움직인다.
  await drag(head, 0, -200, 400, { release: false });
  const over = await shift(sheet, 'f');
  expect(over).toBeLessThan(-20);
  expect(over).toBeGreaterThan(-120);
  const grab = v.getByRole('button', { name: /목록 높이/ });
  await grab.press('ArrowDown');
  await expect(sheet).toHaveAttribute('data-level', '1');
  await grab.press('ArrowDown');
  await expect(v.locator('.fl-words')).toHaveAttribute('inert', '');
  await grab.click();
  await v.getByRole('button', { name: /산/ }).click();
  await expect(v.getByText('1개 외웠어요')).toBeVisible();
});

test('detent sheet can be caught and reversed mid-flight', async ({ page }) => {
  const v = await open(page, 'detent-sheet');
  const sheet = v.locator('.fl-sheet');
  const middle = await settled(sheet, 'f');
  // 같은 프레임 묶음 안에서 올렸다가 움직이는 도중 내린다.
  const jump = await v.evaluate(async (root) => {
    const el = root.querySelector<HTMLElement>('.fl-sheet')!;
    const grab = root.querySelector<HTMLElement>('.fl-grab')!;
    const y = () => new DOMMatrix(getComputedStyle(el).transform).f;
    const frame = () => new Promise(requestAnimationFrame);
    const key = (k: string) => grab.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
    key('ArrowUp');
    const start = y();
    while (y() > start - 40) await frame();
    const before = y();
    key('ArrowDown');
    return { before, after: y() };
  });
  expect(jump.after).toBeCloseTo(jump.before, 0);
  expect(await settled(sheet, 'f')).toBe(middle);
});

test('carousel goes further with a fast flick and stops at both ends', async ({ page }) => {
  const v = await open(page, 'flick-carousel');
  const view = v.locator('.fl-view');
  const at = v.locator('.fl-carousel').getByRole('status');
  await drag(view, -160, 0, 800, { hold: 200 });
  await expect(at).toHaveText(/^2 \//);
  await v.getByRole('button', { name: '이전 한자' }).click();
  await settled(view.locator('ul'), 'e');
  await drag(view, -160, 0, 100);
  await expect(at).toHaveText(/^[4-8] \//);
  await v.getByLabel('관성 예측 없이 비교').check();
  for (let i = 0; i < 8 && (await v.getByRole('button', { name: '이전 한자' }).isEnabled()); i++) await v.getByRole('button', { name: '이전 한자' }).click();
  await settled(view.locator('ul'), 'e');
  await drag(view, -160, 0, 100);
  await expect(at).toHaveText(/^2 \//);
  // 세로로 움직이면 넘기지 않는다.
  await drag(view, -20, 90, 100);
  await expect(at).toHaveText(/^2 \//);
});

test('origin menu grows from its button, reverses, and deletion can be undone', async ({ page }) => {
  const v = await open(page, 'origin-menu', 'web');
  const more = v.getByRole('button', { name: 'JLPT N4 메뉴' });
  await more.click();
  await expect(v.getByRole('menuitem', { name: '고정' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(v.getByRole('menuitem', { name: '사본 만들기' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(more).toBeFocused();
  await expect(v.locator('.fl-menu')).toHaveCount(0);
  await more.click();
  await more.click();
  await expect(v.locator('.fl-menu')).toHaveCount(0);
  await more.click();
  await v.getByRole('menuitem', { name: '삭제' }).click();
  await expect(more).toHaveCount(0);
  await v.getByRole('button', { name: '되돌리기' }).click();
  await expect(more).toBeVisible();
});

test('mobile bottom sheet closes by flick, returns from a short drag and gives focus back', async ({ page }) => {
  const v = await open(page, 'bottom-sheet');
  const opener = v.getByRole('button', { name: '학습 범위 바꾸기' });
  const dialog = v.getByRole('dialog', { name: '학습 범위' });
  await opener.click();
  await expect(dialog).toBeVisible();
  expect(await settled(v.locator('.wm-sheet'), 'f')).toBe(0);
  await drag(v.locator('.wm-sheet-drag'), 0, 50, 500, { hold: 200 });
  expect(await settled(v.locator('.wm-sheet'), 'f')).toBe(0);
  await expect(dialog).toBeVisible();
  await drag(v.locator('.wm-sheet-drag'), 0, 80, 80);
  await expect(v.locator('.wm-sheet')).toHaveCount(0);
  await expect(opener).toBeFocused();
  // 끌기 뒤에도 키보드로 닫을 수 있다.
  await opener.click();
  await v.getByRole('button', { name: '닫기' }).press('Enter');
  await expect(dialog).toHaveCount(0);
});

test('reduced motion lands at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const v = await open(page, 'detent-sheet');
  await v.getByRole('button', { name: /목록 높이/ }).click();
  expect(await shift(v.locator('.fl-sheet'), 'f')).toBe(0);
});

test('showcase has one filled action and never scrolls sideways', async ({ page }) => {
  for (const platform of ['web', 'mobile']) {
    const v = await open(page, 'showcase-page', platform);
    const good = v.locator('[data-example=good]');
    await expect(good.locator('.wc-btn.is-filled')).toHaveCount(1);
    expect(await good.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    await v.getByLabel('나쁜 예 보기').check();
    await expect(v.locator('[data-example=bad]')).toBeVisible();
  }
});
