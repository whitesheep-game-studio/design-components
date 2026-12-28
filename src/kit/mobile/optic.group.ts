import type { KitGroup } from '../types';
import { Demo as EyeAskDemo } from './EyeAsk';
import { Demo as LensCompareDemo } from './LensCompare';
import { Demo as LensNumbersDemo } from './LensNumbers';
import { Demo as FrameFitDemo } from './FrameFit';
import { Demo as LensPlanDemo } from './LensPlan';
import { Demo as GlassesHandoverDemo } from './GlassesHandover';
import { Demo as ContactTeachDemo } from './ContactTeach';
import { Demo as GlassesFixDemo } from './GlassesFix';

// 안경점: WSDS 1.40.0 명세 예제.
export default {
  platform: 'mobile',
  group: '안경점',
  order: 114,
  items: [
    {
      id: "eye-ask",
      name: "눈부터 묻기",
      english: "Eye ask",
      description: "안경으로 풀 일이 아닌 것을 놓치지 않는다.",
      behavior: ["병 이름을 말하지 않고 겪은 일로 묻는다.", "갑자기 번쩍이거나 검은 점이 많아지거나 한쪽이 가려 보인다고 하면 재지 않고 지금 안과나 응급실에 가라고 맨 먼저 말한다.", "잘 모르겠다고 해도 그대로 재지 않고 다시 묻는다.", "앱이 정한 나이보다 어리면 안과에서 받은 종이가 있는지 묻는다.", "걸리는 것이 없어도 눈이 건강하다고 하지 않는다.", "대답은 손님이 고르고 미리 골라 두지 않는다.", "물을 것과 나이는 앱이 넘긴다."],
      specs: [{ value: "갑자기 달라졌으면", label: "재지 않고 안과" }, { value: "걸리는 것이 없어도", label: "건강하다고 하지 않음" }],
      a11y: ["묻는 것과 대답을 한 묶음으로 읽는다.", "지금 갈 일이면 바로 알린다."],
      prompt: "눈부터 묻기(Eye ask): 누구 눈인지와 나이, 물을 것과 대답, 안과에 먼저 갈 까닭, 지금 갈 일, 어린이 안내, 적은 것, 재러 가기. 상태는 default, question-left, all-clear, doctor-first, go-now, child, unsure, written, offline. 지금 갈 일을 맨 먼저 말한다.",
      source: 'mobile/EyeAsk.tsx',
      Demo: EyeAskDemo,
    },
    {
      id: "lens-compare",
      name: "어느 쪽이 더 잘 보이나요",
      english: "Lens compare",
      description: "틀릴까 봐 아무거나 고르지 않는다.",
      behavior: ["맞는 답이 없다고 처음에 말한다.", "둘을 다 본 뒤에 고르고, 비슷하다는 대답을 같은 크기로 둔다.", "다시 보는 횟수를 막지 않는다.", "숫자나 도수를 손님에게 보이지 않아 숫자로 고르지 않게 한다.", "몇 번 남았는지 어림으로 쓴다.", "쉬어도 적은 것이 남는다.", "하나 전으로 돌아갈 수 있다.", "앱이 도수를 정하지 않고 안경사가 정한다."],
      specs: [{ value: "대답", label: "가·나·비슷해요" }, { value: "다시 보기", label: "몇 번이든" }],
      a11y: ["보이는 것이 가인지 나인지 바로 읽는다.", "고르면 다음 차례를 읽는다."],
      prompt: "어느 쪽이 더 잘 보이나요(Lens compare): 지금 재는 눈, 몇 번째인지, 가·나 번갈아 보기, 가·나·비슷해요, 다시 보기, 쉬기, 되돌리기, 끝. 상태는 default, seen-one, picked, same, resting, undone, changed-mind, eye-done, all-done. 비슷하다고 답해도 된다고 쓴다.",
      source: 'mobile/LensCompare.tsx',
      Demo: LensCompareDemo,
    },
    {
      id: "lens-numbers",
      name: "도수 맞춰 보기",
      english: "Lens numbers",
      description: "부호나 오른쪽 왼쪽이 바뀐 안경을 만들지 않는다.",
      behavior: ["더하기와 빼기는 글자로 적지 않고 고르게 한다.", "고르기 전에는 넘어가지 않는다.", "난시가 있으면 축을 꼭 적고, 난시가 없으면 축 칸을 두지 않는다.", "오른쪽과 왼쪽을 말로 쓰고 약자를 함께 둔다.", "범위를 넘으면 까닭을 쓰되 마음대로 고치지 않는다.", "지난번과 많이 다르거나 두 눈의 부호가 다르면 알리고 종이를 다시 보게 한다.", "달라도 맞다고 하면 이어 간다.", "종이가 오래됐으면 알린다.", "도수를 다른 데 보내지 않는다."],
      specs: [{ value: "더하기·빼기", label: "꼭 고름" }, { value: "지난번과 다르면", label: "종이를 다시 봄" }],
      a11y: ["눈, 칸 이름, 부호, 숫자 차례로 읽는다.", "이상한 곳은 칸의 설명으로 읽는다."],
      prompt: "도수 맞춰 보기(Lens numbers): 종이를 쓴 날, 오른쪽·왼쪽마다 도수·난시·축·눈 사이, 더하기·빼기 고르기, 이상한 곳, 지난번과 달라진 것, 맞아요, 저장. 상태는 default, empty, sign-missing, axis-missing, odd-value, big-change, old-paper, checked, saved, failed, offline. 부호를 고르게 한다.",
      source: 'mobile/LensNumbers.tsx',
      Demo: LensNumbersDemo,
    },
    {
      id: "frame-fit",
      name: "안경테 맞는지 보기",
      english: "Frame fit",
      description: "흘러내리거나 아픈 안경을 사지 않는다.",
      behavior: ["볼 곳을 얼굴 그림의 번호와 목록에 같은 차례로 보인다.", "손님이 느끼는 것을 묻고 안경사가 보는 것은 따로 적는다.", "불편한 곳마다 고칠 수 있는지, 다른 크기가 나은지 한 가지로 쓴다.", "고칠 수 없는 곳이 있으면 이 테로 하기를 앞세우지 않고, 그래도 고르면 알린 것을 남긴다.", "얼굴 생김새에 점수를 매기거나 어울린다고 부추기지 않는다.", "얼굴 사진을 찍지 않는다."],
      specs: [{ value: "불편한 곳", label: "고치는 길과 함께" }, { value: "얼굴", label: "점수를 매기지 않음" }],
      a11y: ["그림의 번호를 목록에서 글로 읽는다.", "고르면 남은 곳 수를 알린다."],
      prompt: "안경테 맞는지 보기(Frame fit): 얼굴 그림과 볼 곳, 곳마다 괜찮아요·불편해요, 고치는 길, 고칠 수 없는 곳, 다른 크기, 이 테로 하기. 상태는 default, place-left, all-good, sore, adjusted, not-adjustable, other-size, chosen. 고칠 수 있는지 쓴다.",
      source: 'mobile/FrameFit.tsx',
      Demo: FrameFitDemo,
    },
    {
      id: "lens-plan",
      name: "안경알 고르기",
      english: "Lens plan",
      description: "모르는 이름 때문에 비싼 것을 사지 않는다.",
      behavior: ["쓰는 일을 먼저 묻고 그 일에 되는 것 가운데 가장 싼 것을 맨 앞에 둔다.", "미리 골라 두지 않는다.", "안경알마다 잘하는 일과 못하는 일을 하나씩 쓴다.", "두께는 이 도수로 만들 때 몇 mm인지 견준다.", "덧붙이는 것은 미리 켜지 않고, 눈을 지켜 준다거나 나빠지지 않게 한다고 하지 않는다.", "고른 것이 쓰는 일에 모자라면 알린다.", "더한 값을 늘 보인다.", "값과 두께는 앱이 넘긴다."],
      specs: [{ value: "쓰는 일에 되는 것", label: "싼 것부터" }, { value: "덧붙이는 것", label: "미리 켜지 않음" }],
      a11y: ["안경알마다 이름, 하는 일, 두께, 값을 이어 읽는다.", "더한 값이 바뀌면 조용히 알린다."],
      prompt: "안경알 고르기(Lens plan): 어디에 쓸지, 안경알마다 하는 일과 하지 못하는 일·두께·값, 덧붙이는 것과 값, 테와 안경알을 더한 값, 되는 날, 맞추기. 상태는 default, no-use, picked, not-enough, extra-added, ordered, failed, offline. 못하는 일도 쓴다.",
      source: 'mobile/LensPlan.tsx',
      Demo: LensPlanDemo,
    },
    {
      id: "glasses-handover",
      name: "맞춘 안경 건네기",
      english: "Glasses handover",
      description: "잘못 만든 안경을 쓰고 가지 않는다.",
      behavior: ["건네기 전에 만든 안경을 재서 주문한 값과 나란히 보인다.", "다르면 건네는 버튼을 두지 않고 다시 만든다고 말한다.", "써 보고 멀리, 가까이, 걷기를 하나씩 묻는다.", "어지럽다고 하면 참으라고 하지 않고 잰 값을 다시 볼지 며칠 써 볼지 손님이 고른다.", "며칠 써 본다고 하면 어지러운 동안 운전하지 않게 말한다.", "불편하면 언제까지 오면 되는지 쓴다.", "전에 쓰던 안경을 버리지 말라고 말한다."],
      specs: [{ value: "주문과 다르면", label: "건네지 않음" }, { value: "어지러우면", label: "손님이 고름" }],
      a11y: ["잰 값과 주문한 값을 눈마다 이어 읽는다.", "다르면 다르다고 먼저 읽는다."],
      prompt: "맞춘 안경 건네기(Glasses handover): 맡긴 분과 주문, 잰 값과 주문한 값, 멀리·가까이·걸어 보기, 어지러움, 다시 볼 것, 돌아올 날까지, 건네기. 상태는 default, not-measured, mismatch, trying, dizzy, handed-out, kept-back, failed, offline. 다르면 건네지 않는다.",
      source: 'mobile/GlassesHandover.tsx',
      Demo: GlassesHandoverDemo,
    },
    {
      id: "contact-teach",
      name: "콘택트렌즈 처음 끼기",
      english: "Contact lens teach",
      description: "집에서 못 빼거나 눈이 상하지 않는다.",
      behavior: ["할 것은 손 씻기부터 빼기까지 차례로 하나씩 보인다.", "보여 준 것과 스스로 한 것을 나누고, 두 눈에서 스스로 빼 보기 전에는 가져가기로 끝내지 않는다.", "못 하면 다시 보여 주거나 다른 날 오게 한다.", "쓰는 방법, 쓰는 날까지, 탈이 날 수 있는 것을 꼭 함께 보인다.", "아프거나 빨갛거나 흐리면 바로 빼고 안과에 가라는 말을 맨 앞에 둔다.", "물에 닿지 않게 한다.", "날이 지난 렌즈는 내주지 않는다.", "시간과 날은 앱이 넘긴다."],
      specs: [{ value: "스스로 빼 본 뒤", label: "가져감" }, { value: "아프면", label: "바로 뺌" }],
      a11y: ["지금 할 것과 몇 번째인지 읽는다.", "바로 뺄 때는 늘 제목으로 찾아갈 수 있다."],
      prompt: "콘택트렌즈 처음 끼기(Contact lens teach): 렌즈 이름과 쓰는 날까지, 할 것 차례, 스스로 해 봤는지, 하루에 끼는 시간, 하지 않을 것, 바로 뺄 때, 가져가기. 상태는 default, step-left, needs-help, cannot-remove, all-done, taken-home, expired, offline. 스스로 빼 보게 한다.",
      source: 'mobile/ContactTeach.tsx',
      Demo: ContactTeachDemo,
    },
    {
      id: "glasses-fix",
      name: "안경 고치기",
      english: "Glasses fix",
      description: "맡긴 뒤에 다투지 않는다.",
      behavior: ["어디가 불편한지 손님 말로 고른다.", "돈이 들지 않으면 들지 않는다고 쓴다.", "부러질 수 있으면 까닭과 부러지면 어떻게 되는지 먼저 말하고, 손님이 좋다고 한 뒤에 시작한다.", "안 고치고 그대로 쓰기를 같은 크기로 둔다.", "고칠 수 없으면 까닭과 다른 길을 쓴다.", "고치다 부러졌으면 숨기지 않고 먼저 말하고 앞서 말한 대로 한다.", "새 안경을 사라고 밀지 않는다.", "고친 뒤 써 보고 불편한 곳을 다시 묻는다."],
      specs: [{ value: "부러질 수 있으면", label: "먼저 말함" }, { value: "그대로 쓰기", label: "같은 크기" }],
      a11y: ["곳마다 고칠 수 있는지, 값, 시간을 이어 읽는다.", "부러질 수 있다는 말은 버튼 앞에서 읽는다."],
      prompt: "안경 고치기(Glasses fix): 어디가 불편한지, 여기서 고칠 수 있는지, 부러질 수 있는지, 값과 걸리는 시간, 다른 곳에서 산 안경, 손님 동의, 고친 뒤 살피기. 상태는 default, no-place, quick, may-break, cannot-fix, agreed, declined, fixed, broken, offline. 부러질 수 있다고 먼저 말한다.",
      source: 'mobile/GlassesFix.tsx',
      Demo: GlassesFixDemo,
    },
  ],
} satisfies KitGroup;
