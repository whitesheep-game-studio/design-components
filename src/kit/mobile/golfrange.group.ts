import type { KitGroup } from '../types';
import { Demo as BayFitDemo } from './BayFit';
import { Demo as RangeClearDemo } from './RangeClear';
import { Demo as BallCountDemo } from './BallCount';
import { Demo as NetWatchDemo } from './NetWatch';
import { Demo as ClubCheckDemo } from './ClubCheck';
import { Demo as TeeMatDemo } from './TeeMat';
import { Demo as StrayBallDemo } from './StrayBall';
import { Demo as SwingFilmDemo } from './SwingFilm';

// 골프 연습장: WSDS 1.65.0 명세 예제.
export default {
  platform: 'mobile',
  group: '골프 연습장',
  order: 139,
  items: [
    {
      id: "bay-fit",
      name: "타석 정해 주기",
      english: "Bay fit",
      description: "옆 사람의 채에 맞지 않게 한다.",
      behavior: ["왼손인지, 열세 살 아래인지, 처음인지를 묻고 해당하는 것만 누르게 한다.", "고른 것에 맞는 타석을 앞에서 보듯 한 줄로 그리고 하나만 굵게 보인다.", "왜 그 타석인지 한 줄로 쓴다.", "왼손인 사람에게는 왼손으로 정한 타석을 먼저 준다.", "왼손 타석이 없으면 두 옆이 빈 타석을 준다.", "어린이는 어른이 뒤에서 볼 수 있는 타석을 주고 매트에는 한 사람만 올라가게 쓴다.", "처음인 사람에게는 옆이 빈 타석을 주고 까닭을 다른 손님에게 보이지 않는다.", "간격이 정한 거리보다 좁은 타석은 닫고 고르지 못하게 한다.", "맞는 타석이 없으면 아무 데나 주지 않고 기다릴 시간을 말한다.", "손님이 다른 타석을 바라면 빈 곳 가운데에서 바꿀 수 있고 달라지는 점을 쓴다.", "나이는 어린이인지만 묻고 태어난 날을 적지 않는다.", "간격과 타석 종류는 앱이 넘긴다."],
      specs: [{ value: "맞는 타석이 없으면", label: "기다릴 시간을 말함" }, { value: "간격이 좁은 타석은", label: "닫고 못 고르게 함" }],
      a11y: ["고른 타석의 번호와 까닭, 옆이 비었는지를 이어 읽는다."],
      prompt: "타석 정해 주기(Bay fit): 왼손, 어린이, 처음, 같이 온 사람, 빈 타석, 쓰는 타석, 닫은 타석, 왼손 타석, 타석 사이, 뒤 통로, 고른 까닭. 상태는 default, asking, left-hand, child, beginner, together, picked, no-match, waiting, too-narrow, closed-bay, changed, all-full, failed, offline. 왜 그 타석인지 한 줄로 쓴다.",
      source: 'mobile/BayFit.tsx',
      Demo: BayFitDemo,
    },
    {
      id: "range-clear",
      name: "공 줍기 전에 멈추기",
      english: "Range clear",
      description: "공을 줍는 사람이 맞지 않게 한다.",
      behavior: ["먼저 방송할 글을 보이고 타석마다 멈췄는지 눈으로 보고 누르게 한다.", "모두 멈춤을 한 번에 누르는 단추를 두지 않는다.", "하나라도 남으면 나가는 단추를 열지 않고 남은 타석의 번호를 쓴다.", "비어 있는 타석도 누가 들어올 수 있으니 센다.", "나갈 때 몇 사람이 나가는지 적고 눈에 띄는 옷을 입게 한다.", "줍는 동안 공이 하나라도 날아오면 모두 들어오게 하고 처음부터 다시 멈춘다.", "줍는 차에 탔어도 치게 두지 않는다.", "들어온 사람 수가 나간 수와 같아야 다시 치라고 말한다.", "수가 다르면 찾을 때까지 타석을 열지 않는다.", "손님을 탓하는 말을 방송에 넣지 않는다.", "공 치는 기계를 멈출 수 있는 가게이면 함께 멈춘다.", "타석 수와 방송 글은 앱이 넘긴다."],
      specs: [{ value: "한 타석이라도 남으면", label: "나가는 단추를 안 엶" }, { value: "들어온 수가 다르면", label: "찾을 때까지 안 엶" }],
      a11y: ["멈춘 타석 수와 남은 타석 번호를 이어 읽는다.", "공이 날아오면 바로 읽는다."],
      prompt: "공 줍기 전에 멈추기(Range clear): 멈추라는 방송, 타석마다 멈춤, 답 없는 타석, 나간 사람 수, 줍는 차, 눈에 띄는 옷, 들어온 사람 수, 다시 치기, 공이 날아옴. 상태는 default, calling, some-stopped, one-hitting, no-answer, all-stopped, picking, ball-flying, coming-back, one-missing, all-back, open, failed, offline. 나간 수와 들어온 수를 맞춘다.",
      source: 'mobile/RangeClear.tsx',
      Demo: RangeClearDemo,
    },
    {
      id: "ball-count",
      name: "남은 공 보기",
      english: "Ball count",
      description: "손님이 치는 중에 공이 떨어지지 않게 한다.",
      behavior: ["기계, 바닥, 씻는 곳의 공을 한 막대에서 길이로 나눠 보인다.", "지금 치는 빠르기로 몇 분 뒤에 떨어지는지 쓰고 어림이라고 적는다.", "줍고 씻는 데 걸리는 시간을 빼서 언제 주우러 나갈지 먼저 알린다.", "떨어질 때가 되어서야 알리지 않는다.", "금 가거나 껍질이 벗겨진 공은 빼서 따로 세고 다시 기계에 넣지 않는다.", "모두 더한 수가 처음보다 적으면 모자란 만큼을 보이고 누가 가져갔다고 쓰지 않는다.", "젖은 공은 기계에 바로 넣지 않게 한다.", "세는 기계와 이어짐이 끊기면 마지막 수와 그때를 쓰고 떨어질 때를 셈하지 않는다.", "새 공을 살 때는 뺀 수만큼을 보인다.", "공을 주우러 나가는 일은 타석을 모두 멈추는 화면으로 잇는다.", "걸리는 시간과 공 수는 앱이 넘긴다."],
      specs: [{ value: "줍고 씻는 시간만큼", label: "앞서 알림" }, { value: "금 간 공은", label: "다시 안 넣음" }],
      a11y: ["기계에 남은 수와 떨어질 때까지의 시간, 주울 때를 이어 읽는다."],
      prompt: "남은 공 보기(Ball count): 기계에 남은 공, 바닥에 있는 공, 씻는 공, 금 간 공, 모자란 공, 1분에 나가는 공, 떨어질 때까지, 주울 때, 채운 공. 상태는 default, plenty, pick-soon, low, empty, picked, washing, filled, cracked-out, short, order-more, sensor-lost, failed, offline. 줍고 씻는 시간을 빼서 알린다.",
      source: 'mobile/BallCount.tsx',
      Demo: BallCountDemo,
    },
    {
      id: "net-watch",
      name: "그물 보기",
      english: "Net watch",
      description: "공이 새거나 그물 기둥이 넘어지지 않게 한다.",
      behavior: ["그물을 칸으로 나눠 그리고 칸마다 봤는지와 구멍을 누르게 한다.", "구멍이 있으면 그쪽으로 치는 타석을 닫고 고친 다음에 연다.", "끈으로 묶어 둔 것을 고친 것으로 치지 않는다.", "바람은 지금 세기와 내릴 세기를 한 자에 함께 그린다.", "내릴 세기에 닿기 전에 미리 알리고 타석을 멈춘 다음 그물을 내린다.", "바람이 그 세기를 넘으면 사람이 올라가거나 밑에서 끌지 않게 한다.", "못 내리면 기둥이 쓰러질 쪽에서 사람을 물리고 이웃과 책임자에게 알린다.", "눈이 쌓일 때도 같은 차례로 본다.", "바람이 멎은 다음에는 기둥 밑 볼트와 그물을 보고 나서 올린다.", "볼트가 풀리거나 금이 갔으면 올리지 않고 기술자를 부른다.", "바람을 재는 것이 끊기면 괜찮다고 쓰지 않고 밖을 보게 한다.", "내릴 세기는 그물을 세운 곳이 정하고 앱이 넘긴다."],
      specs: [{ value: "구멍이 있으면", label: "그쪽 타석을 닫음" }, { value: "너무 세서 못 내리면", label: "사람부터 물림" }],
      a11y: ["지금 바람과 내릴 바람, 구멍 난 칸을 이어 읽는다.", "내려야 하면 바로 읽는다."],
      prompt: "그물 보기(Net watch): 그물 칸, 구멍, 가까운 타석, 바람 세기, 눈, 내릴 바람, 내린 그물, 기둥 밑 볼트, 못 내림, 지나는 사람에게 알리기, 다시 올리기. 상태는 default, checking, hole, hole-closed-bay, wind-rising, lower-now, lowered, cannot-lower, snow-heavy, after-storm, bolt-loose, raised, no-wind-data, failed, offline. 세지기 전에 내린다.",
      source: 'mobile/NetWatch.tsx',
      Demo: NetWatchDemo,
    },
    {
      id: "club-check",
      name: "빌려줄 채 보기",
      english: "Club check",
      description: "치는 중에 채 머리가 날아가지 않게 한다.",
      behavior: ["머리, 이음새, 자루, 손잡이 차례로 하나씩 보고 그림에서 지금 볼 곳을 굵게 보인다.", "어떻게 보는지를 손으로 하는 일로 쓴다.", "이음새는 머리와 자루를 잡고 살짝 돌려 움직이는지 본다.", "하나라도 이상하면 남은 곳을 보지 않아도 바로 안 빌려줌으로 바꾼다.", "모르겠다는 답도 안 빌려줌으로 다룬다.", "테이프나 풀로 붙여 다시 내주지 않는다.", "안 빌려주는 채에는 꼬리표를 달고 다른 채와 따로 둔다.", "뜨거운 차 안이나 볕에 오래 두었던 채는 풀이 물러질 수 있어 이음새부터 다시 본다.", "돌려받을 때도 같은 차례로 보고 금이 있어도 손님이 냈다고 정하지 않는다.", "물에 젖었으면 닦아서 세운다.", "화면은 채가 튼튼하다고 쓰지 않고 본 곳에 이상이 없다고 쓴다.", "볼 곳과 물음은 앱이 넘긴다."],
      specs: [{ value: "이음새가 움직이면", label: "바로 안 빌려줌" }, { value: "모르겠다고 답하면", label: "안 빌려줌으로 다룸" }],
      a11y: ["지금 볼 곳과 보는 방법, 남은 곳의 수를 이어 읽는다."],
      prompt: "빌려줄 채 보기(Club check): 채 머리, 이음새, 자루, 손잡이, 무게추, 금, 휨, 녹, 헐거움, 채 번호, 안 빌려줌 꼬리표, 고칠 곳, 돌려받은 때. 상태는 default, head, joint, shaft, grip, loose, cracked, bent, not-sure, tagged, sent-repair, all-good, returned, left-in-heat, failed, offline. 모르겠다는 채는 내주지 않는다.",
      source: 'mobile/ClubCheck.tsx',
      Demo: ClubCheckDemo,
    },
    {
      id: "tee-mat",
      name: "매트 돌리기",
      english: "Tee mat",
      description: "발이 미끄러지거나 채가 바닥에 튀지 않게 한다.",
      behavior: ["매트를 치는 자리와 서는 자리로 나누고 칸마다 덜 닳음, 닳음, 바닥이 보임 가운데 하나로 누른다.", "덜 쓴 칸을 만져 보고 견주게 한다.", "한쪽만 닳았으면 반대로 돌리라고 하고 돌린 모습을 미리 그린다.", "두 쪽이 다 닳았거나 바닥이 보이면 돌리지 않고 바꾸게 한다.", "서는 자리가 미끄럽거나 끝이 들떴으면 닳은 정도와 상관없이 타석을 닫는다.", "물에 젖었으면 마른 다음에 다시 본다.", "닳은 것을 치는 사람의 버릇 탓으로 쓰지 않는다.", "몇 달마다 바꾸라고 날짜로만 정하지 않고 눈과 손으로 본 것으로 정한다.", "돌린 날과 바꾼 날을 남겨 다음에 볼 때 보인다.", "돌릴 수 없는 매트이면 돌리기를 보이지 않는다.", "볼 날수는 앱이 넘긴다."],
      specs: [{ value: "한쪽만 닳았으면", label: "반대로 돌림" }, { value: "끝이 들떴으면", label: "타석을 닫음" }],
      a11y: ["닳은 칸과 할 일, 지난번에 돌린 날을 이어 읽는다."],
      prompt: "매트 돌리기(Tee mat): 매트 칸, 닳은 정도, 치는 자리, 서는 자리, 들뜬 끝, 미끄러짐, 돌리기, 옮기기, 새 매트, 본 날, 돌린 날. 상태는 default, fresh, worn-spot, turn, turned, worn-both, replace, edge-up, slippery, wet, bay-closed, replaced, failed, offline. 덜 쓴 칸을 만져 견준다.",
      source: 'mobile/TeeMat.tsx',
      Demo: TeeMatDemo,
    },
    {
      id: "stray-ball",
      name: "밖으로 나간 공",
      english: "Stray ball",
      description: "다친 사람을 늦게 돕거나 같은 일이 또 생기지 않게 한다.",
      behavior: ["어디에 맞았는지를 사람부터 물으며 모르면 나가서 보게 한다.", "사람이 맞았으면 다른 물음을 두지 않고 모든 타석을 멈추고 옆에 있게 한다.", "머리에 맞았거나 정신이 흐리거나 토하면 119를 가장 크게 보인다.", "괜찮다고 해도 몇 시간 뒤에 아플 수 있다고 알려 주고 연락할 곳을 준다.", "차나 집에 맞았으면 그쪽 타석을 멈추고 사진과 연락처를 받는다.", "찻길에 떨어진 공을 주우러 뛰어들지 않게 한다.", "누구 탓인지, 얼마를 물어 줄지 화면에서 정하지 않고 책임자와 보험에 알리겠다고만 말한다.", "친 손님을 캐묻거나 이름을 맞은 사람에게 주지 않는다.", "공이 나간 쪽 그물에서 구멍을 찾고 못 찾았어도 그쪽 타석은 책임자가 볼 때까지 닫아 둔다.", "아무것도 안 맞았어도 나간 자리를 남긴다.", "적은 것은 이어짐이 끊겨도 남고 이어지면 보낸다."],
      specs: [{ value: "사람이 맞았으면", label: "모든 타석을 멈춤" }, { value: "구멍을 못 찾았어도", label: "그쪽 타석을 닫아 둠" }],
      a11y: ["맞은 곳과 지금 할 일 하나를 이어 읽는다.", "사람이 맞았으면 바로 읽는다."],
      prompt: "밖으로 나간 공(Stray ball): 맞은 곳, 사람, 차, 집, 찻길, 멈춘 타석, 119, 나간 자리, 구멍, 사진, 연락처, 보험, 책임자, 다시 열기. 상태는 default, person-hit, head-hit, call-119, car-hit, house-hit, nothing-hit, bays-stopped, hole-found, no-hole, contact-taken, told-manager, reopened, failed, offline. 사람부터 살핀다.",
      source: 'mobile/StrayBall.tsx',
      Demo: StrayBallDemo,
    },
    {
      id: "swing-film",
      name: "찍거나 잡기 전에 묻기",
      english: "Swing film",
      description: "묻지 않고 찍히거나 몸을 잡히지 않게 한다.",
      behavior: ["찍기, 두기, 올리기, 몸 잡기를 따로 묻고 한 번에 모두 좋다고 누르는 단추를 두지 않는다.", "처음에는 아무것도 골라 두지 않는다.", "왜 찍는지와 누가 보는지, 며칠 뒤에 지우는지를 먼저 쓴다.", "찍지 않는다고 하면 두기와 올리기는 묻지 않는다.", "싫다고 해도 배우는 시간과 값은 그대로라고 쓴다.", "열네 살 아래이면 보호자에게 먼저 묻고 그다음 아이에게도 묻는다.", "보호자가 좋다고 해도 아이가 싫다고 하면 하지 않는다.", "몸을 잡는 일은 한 번 좋다고 했어도 잡을 때마다 어디를 왜 잡는지 말하고 다시 묻는다.", "말이 없으면 싫은 것으로 본다.", "먼저 말과 시범으로 보이고 잡지 않는 길을 늘 함께 둔다.", "언제든 답을 바꾸고 바로 지울 수 있다.", "찍을 때 옆 타석 사람이 담기지 않게 한다.", "두는 날수는 앱이 넘긴다."],
      specs: [{ value: "찍지 않는다고 하면", label: "두기와 올리기는 안 물음" }, { value: "말이 없으면", label: "싫은 것으로 봄" }],
      a11y: ["묻는 것 하나와 싫다고 하면 어떻게 되는지를 이어 읽는다."],
      prompt: "찍거나 잡기 전에 묻기(Swing film): 찍기, 두는 날수, 올리기, 몸 잡기, 잡을 곳, 말로 하기, 열네 살 아래, 보호자, 지우기, 바꾼 답, 물은 때. 상태는 default, asking, guardian-needed, film-yes, film-no, keep-days, post-no, touch-ask, touch-no, by-words, filming, deleted, changed-mind, failed, offline. 싫다고 해도 똑같이 가르친다.",
      source: 'mobile/SwingFilm.tsx',
      Demo: SwingFilmDemo,
    },
  ],
} satisfies KitGroup;
