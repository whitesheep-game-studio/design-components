import type { KitGroup } from '../types';
import { Demo as ToothChartDemo } from './ToothChart';
import { Demo as ToothConfirmDemo } from './ToothConfirm';
import { Demo as GumChartDemo } from './GumChart';
import { Demo as SterileLoadDemo } from './SterileLoad';
import { Demo as CrownTrackDemo } from './CrownTrack';
import { Demo as FearSignalDemo } from './FearSignal';
import { Demo as ToothOptionsDemo } from './ToothOptions';
import { Demo as PullCareDemo } from './PullCare';

// 치과: WSDS 1.47.0 명세 예제.
export default {
  platform: 'mobile',
  group: '치과',
  order: 121,
  items: [
    {
      id: "tooth-chart",
      name: "치아 표 고르기",
      english: "Tooth chart",
      description: "오른쪽 왼쪽을 바꿔 적지 않는다.",
      behavior: ["왼쪽과 오른쪽은 늘 환자의 쪽이라고 그림 양쪽에 쓴다.", "고르면 두 자리 번호와 쉬운 이름을 함께 쓴다.", "번호만 쓰지 않는다.", "없는 이는 자리를 비워 두고 점선으로 그려 번호가 밀리지 않게 한다.", "없는 이를 고르면 막지 않고 표에 없다고 되어 있으니 입안을 다시 보자고 한다.", "앞뒤 화살표로 옆의 이로 옮길 수 있다.", "여러 이를 고르면 하나씩 지울 수 있다.", "젖니와 간니의 번호가 다르므로 어느 표인지 늘 쓴다.", "고른 것을 색으로만 알리지 않는다.", "이의 상태나 병 이름을 짐작하지 않는다.", "없는 이는 지난 기록에서 앱이 넘긴다."],
      specs: [{ value: "쓰는 말", label: "번호와 쉬운 이름" }, { value: "왼쪽과 오른쪽", label: "환자의 쪽" }],
      a11y: ["이마다 위아래와 오른쪽 왼쪽, 몇 번째인지와 번호를 읽는다.", "골랐는지와 없는 이인지를 이어 읽는다."],
      prompt: "치아 표 고르기(Tooth chart): 위아래 이 그림, 환자의 오른쪽과 왼쪽 표시, 번호, 쉬운 이름, 고른 이, 없는 이, 젖니로 바꾸기, 고른 것 지우기. 상태는 default, picked, several, child-teeth, missing-picked, saved, failed, offline. 번호와 쉬운 이름을 함께 쓴다.",
      source: 'mobile/ToothChart.tsx',
      Demo: ToothChartDemo,
    },
    {
      id: "tooth-confirm",
      name: "뽑을 이 확인",
      english: "Tooth confirm",
      description: "다른 이를 뽑지 않는다.",
      behavior: ["먼저 고른 사람의 답을 두 번째 사람에게 보이지 않는다.", "둘이 고른 이가 계획과 모두 같을 때만 뽑아도 된다고 쓴다.", "다르면 두 답을 나란히 보이고 멈춘다.", "누가 틀렸는지 말하지 않는다.", "확실하지 않아요를 늘 고를 수 있고 고르면 멈추고 사진과 입안을 다시 본다.", "이 하나마다 따로 확인한다.", "중간에 멈췄으면 처음부터 다시 확인한다.", "환자께도 어느 쪽인지 여쭙고 다르게 말씀하시면 멈춘다.", "이름을 미리 넣어 두지 않는다.", "확인할 것은 치과가 넘긴다."],
      specs: [{ value: "보는 사람", label: "둘이 따로" }, { value: "다르면", label: "멈춤" }],
      a11y: ["뽑을 이의 쉬운 이름과 번호를 읽고 맞는지 다른지를 가장 먼저 읽는다."],
      prompt: "뽑을 이 확인(Tooth confirm): 뽑을 이 그림, 적힌 계획, 환자께 여쭙기, 두 사람이 따로 고른 이, 사진 띄우기, 소리 내어 세기, 멈추고 다시 보기, 뽑은 뒤 적기. 상태는 default, second, matched, differ, unsure, again, out, failed, offline. 두 사람이 따로 고른다.",
      source: 'mobile/ToothConfirm.tsx',
      Demo: ToothConfirmDemo,
    },
    {
      id: "gum-chart",
      name: "잇몸 깊이 재기",
      english: "Gum chart",
      description: "조금 흔들린 숫자를 나빠졌다고 여기지 않는다.",
      behavior: ["바깥쪽 세 곳과 안쪽 세 곳을 재는 차례대로 적는다.", "숫자를 고르면 다음 곳으로 넘어가고 언제든 고칠 수 있다.", "지난번과 1mm 안에서 다르면 거의 같다고 쓴다.", "2mm부터는 다시 재 보자고 한다.", "피가 난 곳은 숫자와 따로 적고 색과 점을 함께 쓴다.", "빠뜨린 곳은 0으로 두지 않고 비었다고 쓴다.", "재는 사람이 다르면 숫자가 달라질 수 있다고 쓴다.", "담배를 피우면 피가 덜 날 수 있어 피가 없다고 괜찮다고 하지 않는다.", "이를 잘 안 닦았다고 나무라지 않는다.", "볼 만한 깊이는 치과가 넘긴다."],
      specs: [{ value: "이 하나에", label: "여섯 곳" }, { value: "1mm 안이면", label: "거의 같아요" }],
      a11y: ["이와 곳, 깊이, 지난번 깊이, 피가 났는지를 이어 읽는다."],
      prompt: "잇몸 깊이 재기(Gum chart): 이와 재는 곳, 깊이 숫자, 피가 난 곳, 지난번 깊이, 달라진 만큼, 다음 이로, 빠뜨린 곳, 환자께 보일 말. 상태는 default, part, about-same, deeper, bleeding, first-time, saved, failed, offline. 지난번 숫자를 함께 보인다.",
      source: 'mobile/GumChart.tsx',
      Demo: GumChartDemo,
    },
    {
      id: "sterile-load",
      name: "기구 소독 확인",
      english: "Sterile load",
      description: "덜 소독된 기구를 쓰지 않는다.",
      behavior: ["기계 숫자와 봉투 표시, 봉투가 마르고 멀쩡한지를 사람이 하나씩 보고 고른다.", "셋 가운데 하나라도 아니면 내주지 않고 다시 싸서 돌리자고 쓴다.", "저절로 내주지 않는다.", "심는 기구가 든 때에는 균 검사 답이 올 때까지 잡아 둔다.", "균이 나왔다면 소독기를 멈추고 이 소독기에서 나간 기구를 찾는다.", "내줄 때 소독기 번호와 몇 번째인지, 날짜를 쓴 표를 보인다.", "표시 색이 바뀐 것만으로 소독이 끝났다고 쓰지 않는다.", "누가 잘못 넣었는지 묻지 않는다.", "온도와 시간은 기계와 봉투의 설명서대로 치과가 넘긴다."],
      specs: [{ value: "내주는 것", label: "사람이" }, { value: "심는 기구", label: "균 검사 답을 기다림" }],
      a11y: ["소독기와 몇 번째인지, 내줘도 되는지를 먼저 읽고 까닭을 이어 읽는다."],
      prompt: "기구 소독 확인(Sterile load): 소독기와 몇 번째인지, 온도와 압력과 시간, 봉투 표시 색, 봉투가 마르고 멀쩡한지, 균 검사 답, 내줄지 다시 돌릴지, 붙이는 표. 상태는 default, gauge-wrong, colour-same, wet, waiting-spore, spore-found, released, failed, offline. 하나라도 아니면 잡아 둔다.",
      source: 'mobile/SterileLoad.tsx',
      Demo: SterileLoadDemo,
    },
    {
      id: "crown-track",
      name: "보철물 도착 확인",
      english: "Crown track",
      description: "환자가 온 날에야 안 왔다는 것을 알지 않는다.",
      behavior: ["보낸 날과 오는 날, 환자가 오시는 날을 한 줄에 놓아 며칠이 남는지 보인다.", "왔다고 바로 준비됐다고 쓰지 않고 이 번호와 색, 틀에 맞는지를 본 뒤에 쓴다.", "맞지 않으면 무엇이 다른지 적고 다시 만드는 날을 받는다.", "오시는 날 전에 올 수 없으면 전날 알리지 않고 알게 된 날 바로 전화하게 한다.", "옮길 날을 함께 보인다.", "환자께 늦은 것이 누구 탓이라고 쓰지 않는다.", "임시로 씌운 것이 빠지면 어떻게 할지 함께 쓴다.", "날짜는 기공소가 알려 준 대로 앱이 넘긴다."],
      specs: [{ value: "보는 때", label: "오시는 날 전" }, { value: "늦으면", label: "안 날 바로 전화" }],
      a11y: ["맡긴 것과 지금 걸음, 오시는 날까지 남은 날을 이어 읽는다."],
      prompt: "보철물 도착 확인(Crown track): 맡긴 것과 이, 보낸 날, 오는 날, 오시는 날, 걸음 그림, 온 뒤 볼 것, 늦을 때 옮길 날, 다시 만들기. 상태는 default, late, arrived, wrong, remake, ready, moved, failed, offline. 오시는 날보다 먼저 본다.",
      source: 'mobile/CrownTrack.tsx',
      Demo: CrownTrackDemo,
    },
    {
      id: "fear-signal",
      name: "멈춤 신호 정하기",
      english: "Fear signal",
      description: "입을 벌린 채 말을 못 해 참지 않는다.",
      behavior: ["신호는 환자가 고른다.", "손을 들기 어려운 분도 고를 수 있게 소리와 물건을 함께 둔다.", "정한 뒤에 한번 해 보고 시작한다.", "신호를 하면 까닭을 묻지 않고 바로 멈춘다.", "멈춘 화면에는 다시 하기와 더 쉬기, 오늘은 그만하기를 같은 크기로 둔다.", "조금만 참으라거나 다 됐다고 쓰지 않는다.", "몇 번 멈췄는지 세어 보이지 않는다.", "무서워하는지를 점수로 매기지 않는다.", "고른 것은 다음에도 쓸지 여쭙고 적는다."],
      specs: [{ value: "신호는", label: "환자가 고름" }, { value: "멈추면", label: "까닭을 묻지 않음" }],
      a11y: ["고른 신호와 지금 멈췄는지를 읽는다.", "멈추면 멈췄다고 바로 읽는다."],
      prompt: "멈춤 신호 정하기(Fear signal): 신호 고르기, 한번 해 보기, 쉬는 때, 미리 알려 드릴 것, 멈춤, 다시 하기, 오늘은 그만하기. 상태는 default, picked, tried, stopped, resumed, ended, failed, offline. 바로 멈춘다.",
      source: 'mobile/FearSignal.tsx',
      Demo: FearSignalDemo,
    },
    {
      id: "tooth-options",
      name: "치료 고르기",
      english: "Tooth options",
      description: "비싼 것부터 권하지 않는다.",
      behavior: ["방법마다 같은 칸을 같은 차례로 보이고 미리 골라 두지 않는다.", "가장 많이 한다거나 추천이라고 붙이지 않는다.", "보험이 되는지와 환자가 내는 돈을 함께 쓴다.", "이 이에 할 수 없는 방법은 숨기지 않고 왜 안 되는지 쓴다.", "지금 안 하기도 한 방법으로 두고 그동안 볼 것을 쓴다.", "생각해 볼게요를 늘 같은 크기로 두고 오늘 정하지 않아도 된다고 쓴다.", "오늘만 싸다고 하지 않는다.", "고른 뒤에도 바꿀 수 있다.", "값과 보험, 할 수 있는 방법은 치과가 넘긴다."],
      specs: [{ value: "방법마다", label: "값과 횟수" }, { value: "안 하기", label: "같은 크기" }],
      a11y: ["방법의 이름과 오는 횟수, 내는 돈, 보험이 되는지를 같은 차례로 읽는다."],
      prompt: "치료 고르기(Tooth options): 치료할 이, 방법마다 무엇을 하는지, 오는 횟수, 환자가 내는 돈, 보험이 되는지, 좋은 점과 아쉬운 점, 지금 안 하기, 생각해 보기. 상태는 default, picked, wait, thinking, not-possible, agreed, failed, offline. 안 하기도 함께 보인다.",
      source: 'mobile/ToothOptions.tsx',
      Demo: ToothOptionsDemo,
    },
    {
      id: "pull-care",
      name: "이 뺀 뒤 돌보기",
      english: "Pull care",
      description: "괜찮은 일에 놀라지 않고 급한 일을 기다리지 않는다.",
      behavior: ["거즈를 뺄 시각을 몇 시 몇 분으로 쓴다.", "마취가 풀릴 때까지 입술을 씹지 않게 알린다.", "하지 말 것은 언제까지인지 함께 쓴다.", "지금 어떤지를 고르면 기다려도 되는지, 전화할지, 바로 갈지를 가장 먼저 쓴다.", "숨쉬기 힘들거나 온몸에 두드러기가 나면 다른 물음 없이 바로 119에 전화하게 한다.", "약을 더 먹으라거나 그만 먹으라는 말은 치과에 여쭙게 한다.", "병 이름을 말하지 않는다.", "문 닫은 때에 걸 곳을 함께 쓴다.", "시간과 날수는 치과가 넘긴다."],
      specs: [{ value: "거즈는", label: "뺄 시각까지" }, { value: "숨쉬기 힘들면", label: "바로 119" }],
      a11y: ["지금 할 일과 시각을 먼저 읽고, 고른 모습에 따라 할 일을 바로 읽는다."],
      prompt: "이 뺀 뒤 돌보기(Pull care): 거즈 무는 시간, 지금 할 일, 하지 말 것, 날마다 달라지는 것, 지금 어떤지 고르기, 기다릴지 전화할지, 다음 날 전화. 상태는 default, bleeding, swelling, late-pain, go-now, next-day, sent, failed, offline. 거즈 뺄 시각을 쓴다.",
      source: 'mobile/PullCare.tsx',
      Demo: PullCareDemo,
    },
  ],
} satisfies KitGroup;
