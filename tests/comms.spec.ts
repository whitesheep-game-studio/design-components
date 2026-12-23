import { test, expect, type Page } from '@playwright/test';

// WSDS 1.4.0 명세 36종과 대시보드 화면 6종의 핵심 동작.
const open = async (page: Page, id: string, platform = 'mobile') => {
  await page.goto(`#/${platform}/${id}`);
  return page.locator('.stage .kit-view');
};

test('mail list acts only on chosen mail', async ({ page }) => {
  const v = await open(page, 'mail-list');
  await v.getByRole('checkbox', { name: '모두 고르기' }).check();
  await expect(v.getByRole('checkbox', { name: /이민지/ })).toBeChecked();
  const star = v.getByRole('button', { name: '12월 정산 내역이 나왔어요 별표' });
  await star.click();
  await expect(star).toHaveAttribute('aria-pressed', 'true');
});

test('mail view keeps outside images blocked until asked', async ({ page }) => {
  const v = await open(page, 'mail-view');
  await expect(v.getByText('바깥 메일')).toBeVisible();
  await v.getByRole('button', { name: '그림 보기' }).click();
  await expect(v.getByRole('button', { name: '그림 보기' })).toHaveCount(0);
});

test('mail composer notices a forgotten file', async ({ page }) => {
  const v = await open(page, 'mail-composer');
  await v.getByRole('button', { name: '보내기', exact: true }).click();
  await expect(v.getByRole('button', { name: '그냥 보내기' })).toBeVisible();
});

test('channel message acknowledgement counts me once', async ({ page }) => {
  const v = await open(page, 'channel-message');
  await v.getByRole('button', { name: '확인했어요, 2명' }).click();
  await expect(v.getByRole('button', { name: '확인했어요, 1명' })).toHaveAttribute('aria-pressed', 'false');
});

test('thread reply turns the channel choice off after sending', async ({ page }) => {
  const v = await open(page, 'thread-panel');
  await v.getByRole('textbox', { name: '답글' }).fill('좋아요');
  const also = v.getByRole('checkbox', { name: '채널에도 보내기' });
  await also.check();
  await v.getByRole('button', { name: '답글 보내기' }).click();
  await expect(v.getByText('좋아요', { exact: true })).toBeVisible();
  await expect(also).not.toBeChecked();
  await expect(v.getByRole('textbox', { name: '답글' })).toHaveValue('');
});

test('message composer offers people after @', async ({ page }) => {
  const v = await open(page, 'message-composer');
  const box = v.getByRole('combobox', { name: '메시지, 단어장-제작' });
  await box.fill('@');
  await expect(v.getByRole('listbox').getByRole('option').first()).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(box).toHaveValue(/^@\S+ $/);
});

test('block editor adds a block and keeps typing', async ({ page }) => {
  const v = await open(page, 'block-editor');
  const before = await v.getByRole('textbox').count();
  await v.getByRole('button', { name: '블록 추가' }).click();
  await expect(v.getByRole('textbox')).toHaveCount(before + 1);
});

test('global nav opens by press and closes with Escape', async ({ page }) => {
  const v = await open(page, 'global-nav', 'web');
  const menu = v.locator('nav button[aria-expanded]:visible').first();
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('local nav marks the current page', async ({ page }) => {
  const v = await open(page, 'local-nav', 'web');
  await expect(v.locator('[aria-current="page"]').first()).toBeVisible();
});

test('dashboard grid edits by buttons and one failure stays inside', async ({ page }) => {
  const v = await open(page, 'dashboard-grid');
  await expect(v.getByRole('button', { name: '다시 시도' })).toBeVisible();
  await v.getByRole('button', { name: '편집' }).click();
  await v.getByRole('button', { name: /뒤로/ }).first().click();
  await expect(v.getByText(/2번째로 옮겼어요/)).toBeVisible();
});

test('filter bar spells out the dates and clears', async ({ page }) => {
  const v = await open(page, 'filter-bar');
  await v.getByRole('button', { name: '서울, 빼기' }).click();
  await expect(v.getByRole('status')).toHaveText(/12월 16일~22일/);
  await expect(v.getByRole('status')).not.toHaveText(/서울/);
});

test('funnel explains the chosen step', async ({ page }) => {
  const v = await open(page, 'funnel-chart');
  await expect(v.getByRole('status')).toContainText('780명');
  await v.getByRole('button', { name: /장바구니/ }).click();
  await expect(v.getByRole('status')).toContainText('1,200명');
});

test('status board filters to problems', async ({ page }) => {
  const v = await open(page, 'status-board');
  await v.getByRole('button', { name: '문제만 보기' }).click();
  await expect(v.getByRole('button', { name: /로그인/ })).toHaveCount(0);
  await expect(v.getByRole('button', { name: /소식 끊김/ })).toBeVisible();
});

for (const id of ['sales', 'ops', 'support', 'work', 'learning', 'game'])
  test(`dashboard ${id} fits both frames`, async ({ page }) => {
    for (const platform of ['web', 'mobile']) {
      const v = await open(page, 'dashboard-' + id, platform);
      await expect(v.getByRole('heading').first()).toBeVisible();
      expect(await v.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(1);
    }
  });

test('video seeks by ten seconds', async ({ page }) => {
  const v = await open(page, 'video-player');
  await v.getByRole('button', { name: '10초 앞으로' }).click();
  await expect(v.getByRole('slider', { name: '재생 위치' })).toHaveValue('52');
});

test('map pin and list agree', async ({ page }) => {
  const v = await open(page, 'map-view');
  await v.getByRole('button', { name: '2번 역 앞점' }).click();
  await expect(v.getByRole('button', { name: /^2 역 앞점/ })).toHaveAttribute('aria-pressed', 'true');
});

test('seat picker frees and takes a seat', async ({ page }) => {
  const v = await open(page, 'seat-picker');
  const seat = v.getByRole('button', { name: 'B줄 4번' });
  await seat.click();
  await expect(seat).toHaveAttribute('aria-pressed', 'false');
  await v.getByRole('button', { name: 'C줄 1번' }).click();
  await expect(v.getByRole('button', { name: 'C줄 1번' })).toHaveAttribute('aria-pressed', 'true');
});

test('time picker reads the time in words', async ({ page }) => {
  const v = await open(page, 'time-picker');
  await v.getByRole('button', { name: '오전 9시' }).click();
  await expect(v.getByRole('status')).toContainText('오전 9시');
});

test('poll hides results until voting', async ({ page }) => {
  const v = await open(page, 'poll');
  await expect(v.getByText(/%/)).toHaveCount(0);
  await v.getByRole('radio', { name: '일요일 오후' }).check();
  await v.getByRole('button', { name: '투표하기' }).click();
  await expect(v.getByText(/%/).first()).toBeVisible();
});

test('story pauses and moves by buttons', async ({ page }) => {
  const v = await open(page, 'story-viewer');
  await v.getByRole('button', { name: '멈추기' }).click();
  await v.getByRole('button', { name: '다음' }).click();
  await expect(v.getByRole('button', { name: '이전' })).toBeEnabled();
});

test('qr asks before the camera', async ({ page }) => {
  const v = await open(page, 'qr-scanner');
  await v.getByRole('button', { name: '카메라 켜기' }).click();
  await expect(v.getByRole('button', { name: '카메라 켜기' })).toHaveCount(0);
});

test('hand cards spend energy only on play', async ({ page }) => {
  const v = await open(page, 'hand-cards');
  await v.getByRole('button', { name: '베기, 비용 1' }).click();
  await expect(v.getByRole('button', { name: '불꽃, 비용 2' })).toBeVisible();
  await v.getByRole('button', { name: '카드 내기' }).click();
  await expect(v.getByRole('button', { name: '베기, 비용 1' })).toHaveCount(0);
});

test('equipment is worn from the list', async ({ page }) => {
  const v = await open(page, 'equipment-slots');
  await v.getByRole('button', { name: '강철 검 끼기' }).click();
  await expect(v.getByRole('button', { name: '무기 강철 검' })).toBeVisible();
});

test('shop lowers the stock', async ({ page }) => {
  const v = await open(page, 'shop-grid');
  await v.getByRole('button', { name: '사기' }).click();
  await expect(v.getByRole('button', { name: /열쇠 3개 120 1개 남음/ })).toBeVisible();
});

test('gacha can be skipped and shows odds', async ({ page }) => {
  const v = await open(page, 'gacha-result');
  await v.getByRole('button', { name: '건너뛰기' }).click();
  await expect(v.getByRole('button', { name: '확인' })).toBeEnabled();
  await v.getByRole('button', { name: '나올 확률 보기' }).click();
  await expect(v.getByText(/2%/).first()).toBeVisible();
});

test('season pass claims everything once', async ({ page }) => {
  const v = await open(page, 'season-pass');
  await v.getByRole('button', { name: '2개 모두 받기' }).click();
  await expect(v.getByRole('button', { name: '2개 모두 받기' })).toHaveCount(0);
});

test('locked character cannot be decided', async ({ page }) => {
  const v = await open(page, 'character-select');
  await v.getByRole('button', { name: '서아, 마법사, 잠김' }).click();
  await expect(v.getByRole('button', { name: /정하기/ })).toBeDisabled();
});

test('damage lowers health even with numbers hidden', async ({ page }) => {
  const v = await open(page, 'damage-number');
  await v.getByRole('checkbox', { name: '숫자 보이기' }).uncheck();
  await v.getByRole('button', { name: '때리기' }).click();
  await expect(v.getByRole('status')).not.toHaveText('골렘 체력 200 / 200');
});

test('losing puts trying again first', async ({ page }) => {
  const v = await open(page, 'battle-result');
  await v.getByRole('button', { name: '진 모습 보기' }).click();
  await expect(v.getByRole('button', { name: '다음 단계' })).toHaveCount(0);
  await expect(v.getByRole('button', { name: '다시 하기' })).toBeVisible();
});
