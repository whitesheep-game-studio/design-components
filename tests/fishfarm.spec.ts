import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 양식장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'fish-air red-tide fish-loss drug-wait sump-enter pen-walk pump-wet diver-up'.split(' ');
type Stage = ReturnType<Page['locator']>;
const button = (s: Stage, name: string) => s.getByRole('button', { name, exact: true });
const go = async (s: Stage, ...names: string[]) => { for (const name of names) await button(s, name).first().click(); };
const more = async (s: Stage, name: string, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name: new RegExp(`^${name} (늘리기|더하기)|^${name}.*\\+`) }).click(); };
const at = (s: Stage, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });
const tick = async (s: Stage, ...names: string[]) => { for (const name of names) await s.getByRole('checkbox', { name, exact: true }).check(); };
const sees = (s: Stage, text: string) => expect(s).toContainText(text);
const none = (s: Stage, name: string) => expect(button(s, name)).toHaveCount(0);
const off = (s: Stage, name: string) => expect(button(s, name)).toBeDisabled();

test('nobody feeds before it was measured, and low water gets air first', async ({ page }) => {
  const s = await open(page, 'fish-air');
  await sees(s, '산소부터 재요');
  await off(s, '먹이 주기');
  await none(s, '산소 넣기');
  await more(s, '산소', 2);
  await sees(s, '먹이를 줘도 돼요');
  await go(s, '먹이 주기');
  await sees(s, '먹이를 주고 있어요');
  await go(s, '다음 수조 재기');
  await sees(s, '산소부터 재요');
  await off(s, '먹이 주기');
});

test('fish that gasp come before the meter, and a dead machine is left alone', async ({ page }) => {
  const s = await open(page, 'fish-air');
  await go(s, '물고기가 수면에서 입을 뻐끔거려요');
  await sees(s, '물에 산소를 넣어요');
  await off(s, '다시 재기');
  await tick(s, '먹이를 멈췄어요');
  await sees(s, '2가지 남았어요. 물에 들어가지 않아요');
  await go(s, '기계가 안 돌아요');
  await sees(s, '비상 산소를 써요');
  await go(s, '없거나 안 나와요');
  await sees(s, '지금 도움을 청해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '비상 산소를 써요');
  await go(s, '없거나 안 나와요', '도움을 청했어요');
  await sees(s, '3가지 남았어요. 물에 들어가지 않아요');
  await tick(s, '먹이를 멈췄어요', '공기나 산소를 틀었어요', '방울이 나오는 것을 봤어요');
  await sees(s, '모두 했어요');
  await go(s, '다시 재기');
  await sees(s, '산소부터 재요');
  await off(s, '먹이 주기');
});

test('not sure means red, and air comes before less water', async ({ page }) => {
  const s = await open(page, 'red-tide');
  await sees(s, '물이 붉거나 갈색인가요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '먹이를 멈추고 산소를 넣어요');
  await tick(s, '먹이를 멈췄어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '물이 붉거나 갈색인가요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '먹이를 멈추고 산소를 넣어요');
  await off(s, '다음: 알리기');
  await tick(s, '먹이를 멈췄어요', '산소를 틀었어요', '산소를 튼 채로 바닷물을 덜 들였어요');
  await sees(s, '모두 했어요');
  await go(s, '다음: 알리기');
  await sees(s, '수산 부서에 알려요');
  await go(s, '알렸어요');
  await sees(s, '산소를 켜 두고 기다려요');
  await go(s, '물을 다시 보기');
  await sees(s, '물이 붉거나 갈색인가요?');
  await go(s, '아니에요');
  await sees(s, '먹이를 조금씩 줘요');
  await go(s, '물이 붉어졌거나 모르겠어요');
  await sees(s, '먹이를 멈추고 산소를 넣어요');
  await off(s, '다음: 알리기');
});

test('dead fish are told, and the work goes on where it was', async ({ page }) => {
  const s = await open(page, 'red-tide');
  await at(s, '기다리는 중');
  await go(s, '물고기가 죽었어요');
  await sees(s, '죽은 물고기를 알려요');
  await go(s, '잘못 봤어요');
  await sees(s, '산소를 켜 두고 기다려요');
  await go(s, '물고기가 죽었어요', '죽은 물고기를 알렸어요');
  await sees(s, '산소를 켜 두고 기다려요');
  await go(s, '물을 다시 보기', '아니에요', '다시 보기');
  await sees(s, '물이 붉거나 갈색인가요?');
});

test('fish that died of something unknown are reported and left there', async ({ page }) => {
  const s = await open(page, 'fish-loss');
  await sees(s, '밖에서 대강 세요');
  await off(s, '다음: 까닭');
  await more(s, '죽은 물고기', 2);
  await go(s, '다음: 까닭');
  await sees(s, '왜 죽었는지 아나요?');
  await go(s, '병 같거나 모르겠어요');
  await sees(s, '지금 시·군·구에 알려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '왜 죽었는지 아나요?');
  await go(s, '병 같거나 모르겠어요', '알렸어요');
  await sees(s, '모두 그대로 둬요');
  await off(s, '다음: 검사');
  await tick(s, '죽은 물고기를 옮기지 않았어요', '산 물고기도 다른 수조로 옮기지 않았어요', '이 수조의 뜰채와 장화를 따로 뒀어요');
  await sees(s, '검사하는 분을 기다려요');
  await go(s, '다음: 검사');
  await sees(s, '검사한 분이 치우는 방법을 알려 줬나요?');
  await go(s, '아직이거나 모르겠어요');
  await sees(s, '검사하는 분을 기다려요');
  await go(s, '다음: 검사', '네, 알려 줬어요');
  await sees(s, '알려 준 대로 치워요');
  await go(s, '잘못 봤어요');
  await sees(s, '검사한 분이 치우는 방법을 알려 줬나요?');
  await go(s, '네, 알려 줬어요', '다 치웠어요');
  await sees(s, '남은 물고기를 날마다 봐요');
  await go(s, '더 죽어요');
  await sees(s, '지금 시·군·구에 알려요');
});

test('a known cause is written down, and more dead fish are a call', async ({ page }) => {
  const s = await open(page, 'fish-loss');
  await more(s, '죽은 물고기', 1);
  await go(s, '다음: 까닭', '까닭을 분명히 알아요');
  await sees(s, '까닭을 고치고 적어 둬요');
  await go(s, '잘못 봤어요');
  await sees(s, '왜 죽었는지 아나요?');
  await go(s, '까닭을 분명히 알아요', '더 죽어요');
  await sees(s, '지금 시·군·구에 알려요');
  await go(s, '알렸어요');
  await sees(s, '모두 그대로 둬요');
  await off(s, '다음: 검사');
});

test('the days come from the label, and more of the drug starts them again', async ({ page }) => {
  const s = await open(page, 'drug-wait');
  await sees(s, '약 봉지에서 날수를 봐요');
  await sees(s, '안 봄');
  await off(s, '마지막으로 먹인 날부터 세기');
  await go(s, '우리 물고기가 없거나 봉지가 없어요');
  await sees(s, '날수부터 알아봐요');
  await go(s, '잘못 봤어요');
  await sees(s, '약 봉지에서 날수를 봐요');
  await more(s, '기다릴 날', 2);
  await go(s, '마지막으로 먹인 날부터 세기');
  await sees(s, '아직 내보내지 않아요');
  await off(s, '다음: 뜰채와 상자');
  await more(s, '마지막으로 먹인 뒤 지난 날', 2);
  await sees(s, '날이 다 지났어요');
  await go(s, '다음: 뜰채와 상자');
  await sees(s, '뜰채·상자·먹이에 약이 닿았나요?');
  await go(s, '약을 또 먹였거나 모르겠어요');
  await sees(s, '처음부터 다시 세요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '뜰채·상자·먹이에 약이 닿았나요?');
  await go(s, '약을 또 먹였거나 모르겠어요', '봉지를 다시 보기');
  await sees(s, '약 봉지에서 날수를 봐요');
  await off(s, '마지막으로 먹인 날부터 세기');
});

test('a net the drug may have touched is washed and looked at again', async ({ page }) => {
  const s = await open(page, 'drug-wait');
  await at(s, '도구 보기');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '씻거나 다른 것을 써요');
  await go(s, '씻었어요. 다시 보기');
  await sees(s, '뜰채·상자·먹이에 약이 닿았나요?');
  await go(s, '아니에요');
  await sees(s, '적어 두고 내보내요');
  await go(s, '내보냈어요');
  await sees(s, '적은 것을 보관해요');
  await go(s, '다음 약');
  await sees(s, '약 봉지에서 날수를 봐요');
  await off(s, '마지막으로 먹인 날부터 세기');
});

test('nobody goes in before the tank was shut and measured', async ({ page }) => {
  const s = await open(page, 'sump-enter');
  await sees(s, '들어가기 전에 해요');
  await go(s, '불러도 대답이 없어요');
  await sees(s, '들어가지 않아요. 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '들어가기 전에 해요');
  await off(s, '공기 재기');
  await tick(s, '들어오는 물을 잠그고 자물쇠를 채웠어요', '펌프 전기를 껐어요', '물을 다 뺐어요', '끝날 때까지 밖에 있을 분을 정했어요');
  await sees(s, '모두 잠갔고 밖에 한 분이 있어요');
  await go(s, '공기 재기');
  await sees(s, '밖에서 산소를 재요');
  await off(s, '다음: 가스');
  await none(s, '바람 넣기');
  await more(s, '산소', 1);
  await sees(s, '산소는 맞아요');
  await go(s, '다음: 가스');
  await sees(s, '황화수소가 10ppm보다 적나요?');
  await go(s, '아니거나 모르겠어요');
  await sees(s, '바람을 넣고, 아무도 안 들어가요');
  await go(s, '처음부터 다시 보기');
  await sees(s, '들어가기 전에 해요');
  await off(s, '공기 재기');
});

test('the heads are counted before the lid is shut', async ({ page }) => {
  const s = await open(page, 'sump-enter');
  await at(s, '안에서 일하는 중');
  await go(s, '모두 나왔어요');
  await sees(s, '뚜껑을 닫고 잠가요');
  await go(s, '불러도 대답이 없어요');
  await sees(s, '들어가지 않아요. 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '뚜껑을 닫고 잠가요');
});

test('who does not answer is pulled from outside, and nobody follows', async ({ page }) => {
  const s = await open(page, 'sump-enter');
  await at(s, '안에서 일하는 중');
  await go(s, '어지럽거나 냄새·경보가 있어요');
  await sees(s, '지금 모두 나와요');
  await go(s, '불러도 대답이 없어요');
  await sees(s, '들어가지 않아요. 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 모두 나와요');
  await go(s, '아픈 분이 있거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '맑은 공기에 눕혀요. 혼자 두지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 모두 나와요');
  await go(s, '불러도 대답이 없어요', '저수조 밖으로 나왔어요');
  await tick(s, '119에 전화했어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '들어가지 않아요. 119에 전화해요');
  await go(s, '저수조 밖으로 나왔어요', '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '바람을 넣고, 아무도 안 들어가요');
});

test('the vest comes first, and a loose board is not stepped on', async ({ page }) => {
  const s = await open(page, 'pen-walk');
  await sees(s, '발판에 오르기 전에 챙겨요');
  await off(s, '나가기');
  await tick(s, '모두 구명조끼를 입고 채웠어요', '혼자 나가지 않아요', '줄 달린 구명튜브가 손 닿는 곳에 있어요', '올라올 사다리가 어디 있는지 알아요');
  await sees(s, '함께 나가도 돼요');
  await go(s, '나가기');
  await sees(s, '발판을 천천히 걸어요');
  await go(s, '발판이 흔들리거나 미끄러워요');
  await sees(s, '그 발판은 밟지 않아요');
  await go(s, '막고 알렸어요');
  await sees(s, '발판을 천천히 걸어요');
  await go(s, '바람이나 물결이 세져요');
  await sees(s, '지금 뭍으로 와요');
  await go(s, '모두 뭍에 있어요');
  await sees(s, '발판과 줄을 봐요');
  await go(s, '다시 나가기');
  await sees(s, '발판에 오르기 전에 챙겨요');
  await off(s, '나가기');
});

test('a ring is thrown, and who is out of the water is still watched', async ({ page }) => {
  const s = await open(page, 'pen-walk');
  await at(s, '발판 위');
  await go(s, '물에 빠졌어요');
  await sees(s, '구명튜브를 던져요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '발판을 천천히 걸어요');
  await go(s, '물에 빠졌어요', '안 보이거나 못 올려요');
  await sees(s, '지금 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '구명튜브를 던져요');
  await go(s, '물 밖으로 올렸어요');
  await sees(s, '깨어서 숨을 잘 쉬고 말하나요?');
  await go(s, '네, 모두 그래요');
  await sees(s, '젖은 옷을 벗기고 덮어 줘요');
  await go(s, '기침·졸음·떨림이 있거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '눕히고 덮어 줘요. 배를 누르지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '깨어서 숨을 잘 쉬고 말하나요?');
  await go(s, '아니거나 모르겠어요', '숨을 안 쉬거나 모르겠어요', '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '발판과 줄을 봐요');
});

test('the power is cut, locked and tried before anyone touches the pump', async ({ page }) => {
  const s = await open(page, 'pump-wet');
  await sees(s, '만지기 전에 전기부터 꺼요');
  await off(s, '펌프 꺼내기');
  await tick(s, '마른 손으로 차단기를 내렸어요', '자물쇠를 채우고 표를 걸었어요', '스위치를 눌러도 안 돌아요');
  await off(s, '펌프 꺼내기');
  await tick(s, '검전기에 전기가 안 잡혀요');
  await sees(s, '전기가 꺼졌어요');
  await go(s, '펌프 꺼내기');
  await sees(s, '물 밖으로 꺼내요');
  await go(s, '청소하고 다시 넣었어요');
  await sees(s, '모두 물 밖에 있나요?');
  await go(s, '아니거나 모르겠어요');
  await sees(s, '물 밖으로 꺼내요');
  await go(s, '청소하고 다시 넣었어요', '네. 자물쇠를 풀었어요');
  await sees(s, '마른 손으로 차단기를 올려요');
  await go(s, '떨어지거나 소리·냄새가 이상해요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
  await go(s, '전기 기사가 봤어요');
  await sees(s, '만지기 전에 전기부터 꺼요');
  await off(s, '펌프 꺼내기');
});

test('a shock: the power first, and then the hospital even so', async ({ page }) => {
  const s = await open(page, 'pump-wet');
  await at(s, '펌프 꺼내기');
  await go(s, '감전됐어요');
  await sees(s, '만지지 않아요. 전기부터 꺼요');
  await none(s, '감전됐어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '물 밖으로 꺼내요');
  await go(s, '감전됐어요', '못 끄거나 차단기를 못 찾아요');
  await sees(s, '떨어져서 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '만지지 않아요. 전기부터 꺼요');
  await go(s, '전기를 껐고 물 밖으로 옮겼어요');
  await sees(s, '깨어서 숨을 잘 쉬나요?');
  await go(s, '네, 둘 다 그래요');
  await sees(s, '그래도 오늘 병원에 가요');
  await go(s, '더 아프거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '물에서 떨어뜨려 눕혀요. 혼자 두지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '깨어서 숨을 잘 쉬나요?');
  await go(s, '아니거나 모르겠어요', '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
});

test('the time is counted down there and at the stop', async ({ page }) => {
  const s = await open(page, 'diver-up');
  await sees(s, '들어가기 전에 봐요');
  await off(s, '들어갔어요');
  await tick(s, '둘이 함께 들어가고 한 분은 배에 남아요', '공기통에 공기가 넉넉해요', '오늘 들어갈 깊이와 시간을 표에서 봤어요', '배에 산소와 전화가 있어요');
  await sees(s, '들어가도 돼요');
  await go(s, '들어갔어요');
  await sees(s, '물속에 있어요');
  await more(s, '지난 시간', 6);
  await sees(s, '올라오라고 알릴 시간이에요');
  await go(s, '올라오고 있어요');
  await sees(s, '천천히 올라와요');
  await go(s, '그 깊이에서 멈췄어요');
  await sees(s, '5m에서 3분 쉬어요');
  await off(s, '배에 올라왔어요');
  await more(s, '지난 시간', 3);
  await sees(s, '나와도 돼요');
  await go(s, '배에 올라왔어요');
  await sees(s, '아프거나 저리거나 어지럽거나 몹시 지쳤나요?');
  await go(s, '아니에요');
  await sees(s, '오늘은 다른 분과 함께 있어요');
  await go(s, '저녁에도 아픈 데가 없어요');
  await sees(s, '깊이와 시간을 적어요');
  await go(s, '다음 잠수');
  await sees(s, '들어가기 전에 봐요');
  await off(s, '들어갔어요');
});

test('pain after a dive is a call, and who is not seen is looked for from the boat', async ({ page }) => {
  const s = await open(page, 'diver-up');
  await at(s, '물속에 있음');
  await go(s, '안 올라오거나 방울이 안 보여요');
  await sees(s, '지금 119에 전화해요');
  await go(s, '물 밖으로 나왔어요');
  await sees(s, '119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '물속에 있어요');
  await go(s, '올라오고 있어요', '빨리 올라왔거나 안 멈췄어요');
  await sees(s, '아프거나 저리거나 어지럽거나 몹시 지쳤나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '잠수했다고 말해요. 나아지려고 다시 물에 들어가지 않아요');
  await tick(s, '산소 마스크로 숨 쉬고 있어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '아프거나 저리거나 어지럽거나 몹시 지쳤나요?');
  await go(s, '아니에요');
  await sees(s, '오늘 잠수병을 보는 병원에 물어봐요');
  await go(s, '이제 아프거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await go(s, '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '함께 들어간 분은 어떤가요?');
  await go(s, '안 올라오거나 방울이 안 보여요');
  await sees(s, '지금 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '함께 들어간 분은 어떤가요?');
  await go(s, '아프거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '함께 들어간 분은 어떤가요?');
  await go(s, '아프거나 모르겠어요', '구조대에 맡겼어요');
  await sees(s, '함께 들어간 분은 어떤가요?');
  await go(s, '올라왔고 아픈 데가 없어요');
  await sees(s, '오늘 잠수병을 보는 병원에 물어봐요');
  await go(s, '저녁에도 아픈 데가 없어요');
  await sees(s, '깊이와 시간을 적어요');
  await go(s, '이제 아프거나 모르겠어요');
  await sees(s, '119에 전화해요');
});

for (const platform of ['web', 'mobile', 'windows', 'macos']) {
  test(`${platform}: every state fits a 360px phone`, async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: 360, height: 800 });
    for (const id of IDS) {
      const s = await open(page, id, platform);
      const pick = s.getByLabel('상태', { exact: true });
      for (const label of await pick.locator('option').allTextContents()) {
        await pick.selectOption({ label });
        const wide = await s.locator('.wc').first().evaluate((e) => [...e.querySelectorAll('*')].filter((x) => x.getBoundingClientRect().right > e.getBoundingClientRect().right + 1).length);
        expect(wide, `${id} ${label}`).toBe(0);
      }
    }
  });
}
