import type { KitGroup } from '../types';
import { Demo as LaneBoardDemo } from './LaneBoard';
import { Demo as ShoeLoanDemo } from './ShoeLoan';
import { Demo as BallFitDemo } from './BallFit';
import { Demo as ScoreFixDemo } from './ScoreFix';
import { Demo as PinJamDemo } from './PinJam';
import { Demo as TableClockDemo } from './TableClock';
import { Demo as CueCheckDemo } from './CueCheck';
import { Demo as ClothCareDemo } from './ClothCare';

// 볼링·당구장: WSDS 1.57.0 명세 예제.
export default {
  platform: 'mobile',
  group: '볼링·당구장',
  order: 131,
  items: [
    {
      id: "lane-board",
      name: "레인 현황",
      english: "Lane board",
      description: "빈 레인을 두고 손님을 세워 두지 않는다.",
      behavior: ["레인을 가게에 놓인 차례대로 세로로 길게 그리고 번호와 상태, 남은 게임을 글자로도 쓴다.", "걷는 곳이 젖은 레인과 멈춘 레인은 빈 레인으로 세지 않는다.", "기다리는 손님을 고르면 사람 수에 맞는 레인을 고르고 까닭을 한 줄로 쓴다.", "한 레인에 칠 수 있는 사람보다 많으면 공이 돌아오는 길을 함께 쓰는 붙은 두 레인을 권한다.", "맞는 레인이 없으면 가장 먼저 끝날 레인과 기다릴 시간을 쯤으로 쓴다.", "먼저 온 손님을 건너뛰면 그 손님의 차례를 함께 보인다.", "손님의 이름은 쓰지 않고 부르는 번호만 쓴다.", "한 레인의 사람 수와 한 게임의 시간은 앱이 넘긴다."],
      specs: [{ value: "사람이 한 레인보다 많으면", label: "붙은 두 레인을 권함" }, { value: "걷는 곳이 젖었으면", label: "빈 레인으로 세지 않음" }],
      a11y: ["레인 번호와 상태, 남은 게임, 앉힐 레인을 이어 읽는다.", "색만으로 알리지 않는다."],
      prompt: "레인 현황(Lane board): 레인 그림, 레인 번호, 남은 게임, 사람 수, 비었음, 치는 중, 곧 끝남, 멈춤, 걷는 곳 젖음, 기다리는 손님, 앉힐 레인, 붙은 레인. 상태는 default, selected, ending-soon, stopped, approach-wet, waiting, pair-needed, none-left, assigned, failed, offline. 젖은 레인은 비워 둔다.",
      source: 'mobile/LaneBoard.tsx',
      Demo: LaneBoardDemo,
    },
    {
      id: "shoe-loan",
      name: "신발 빌려주기",
      english: "Shoe loan",
      description: "젖은 신발을 내주지 않는다.",
      behavior: ["발 길이를 밀리미터로 고르면 남은 켤레를 보인다.", "남은 것이 없으면 한 치수 위와 아래를 켤레 수와 함께 권하고 작은 것을 먼저 권하지 않는다.", "돌아온 신발은 밑창이 젖었거나 닳았는지부터 묻는다.", "밑창이 젖으면 걷다가 갑자기 멈춰 넘어질 수 있다고 쓰고 말리는 칸으로 보낸다.", "닳거나 떨어진 신발은 빼 둔다.", "뿌린 뒤 마르는 시간은 쯤으로 쓰고 사람이 마른 것을 만져 본 뒤에만 다시 낸다.", "말리는 켤레는 남은 켤레로 세지 않는다.", "한 짝만 돌아오면 손님을 의심하지 않고 찾을 것으로 적는다.", "손님의 발 길이는 이름과 함께 남기지 않는다.", "말리는 시간은 앱이 넘긴다."],
      specs: [{ value: "밑창이 젖었으면", label: "말리는 칸으로 보냄" }, { value: "남은 것이 없으면", label: "위아래 한 치수를 켤레 수와 함께" }],
      a11y: ["발 길이와 남은 켤레, 말리는 켤레를 이어 읽는다."],
      prompt: "신발 빌려주기(Shoe loan): 발 길이, 남은 켤레, 한 치수 위와 아래, 신발 번호, 묶음에 담기, 돌아옴, 밑창 보기, 뿌리고 말리기, 다시 낼 때, 다시 내기. 상태는 default, picked, none-left, neighbour, lent, returned, sole-wet, drying, ready, worn, missing, failed, offline. 마른 것을 만져 보고 낸다.",
      source: 'mobile/ShoeLoan.tsx',
      Demo: ShoeLoanDemo,
    },
    {
      id: "ball-fit",
      name: "공 고르기",
      english: "Ball fit",
      description: "팔에 무거운 공을 고르지 않는다.",
      behavior: ["몸무게를 묻지 않고 처음, 아이, 자주 치는 사람 가운데 하나를 골라 시작할 무게를 보인다.", "두 손으로 들어 흔들어 본 느낌을 물어 무거우면 한 파운드 낮추고 가벼우면 한 파운드 높인다.", "엄지가 끼면 구멍이 큰 공을, 헐거워 꽉 쥐게 되면 작은 공을 권한다.", "손바닥과 공 사이에 연필 하나가 들어갈 틈이 있는지 묻는다.", "손목이나 어깨가 아프다고 하면 무게를 낮추기보다 먼저 쉬게 하고 굴림대를 권한다.", "고른 공은 무게와 색, 놓인 칸을 함께 쓴다.", "무게는 파운드와 킬로그램을 함께 쓴다.", "규칙이 정한 가장 무거운 공을 넘기지 않는다.", "남녀로 무게를 나누지 않는다.", "시작 무게와 있는 공은 앱이 넘긴다."],
      specs: [{ value: "아프다고 하면", label: "먼저 쉬게 함" }, { value: "엄지가 끼면", label: "구멍이 큰 공을 권함" }],
      a11y: ["고른 무게와 다음에 물을 것, 놓인 칸을 이어 읽는다."],
      prompt: "공 고르기(Ball fit): 시작 무게, 들어 본 느낌, 엄지 구멍, 손바닥 틈, 가벼운 공, 무거운 공, 아픈 곳, 고른 공, 놓인 칸, 다시 고르기. 상태는 default, start, too-heavy, too-light, thumb-tight, thumb-loose, span-wide, fits, sore, child, none-left, failed, offline. 들어 본 느낌을 묻는다.",
      source: 'mobile/BallFit.tsx',
      Demo: BallFitDemo,
    },
    {
      id: "score-fix",
      name: "점수 고치기",
      english: "Score fix",
      description: "고친 칸 뒤의 점수까지 맞는다.",
      behavior: ["프레임을 고르고 던진 차례를 고르면 핀 열 개를 레인에 선 모양대로 그려 눌러서 세우거나 넘긴다.", "핀마다 번호를 쓴다.", "첫 번째에 넘어진 핀은 두 번째에서 누를 수 없다.", "저장하기 전에 고친 프레임의 전과 뒤, 그 뒤의 합계가 어떻게 바뀌는지 나란히 보인다.", "스트라이크 뒤 두 번, 스페어 뒤 한 번을 더해 셈하고 아직 던지지 않아 셈할 수 없는 칸은 비워 둔다.", "열 번째 프레임은 스트라이크나 스페어일 때만 세 번째가 열린다.", "저장은 누가 언제 고쳤는지 남기고 되돌릴 수 있다.", "손님의 말이 틀렸다고 쓰지 않는다."],
      specs: [{ value: "다음 공을 아직 던지지 않았으면", label: "합계를 비워 둠" }, { value: "넘어진 핀을 다시 누르면", label: "두 번째에서는 누를 수 없음" }],
      a11y: ["프레임과 던진 차례, 넘어진 핀 수, 바뀐 합계를 이어 읽는다."],
      prompt: "점수 고치기(Score fix): 치는 사람, 프레임, 첫 번째와 두 번째, 핀 열 개 그림, 넘어진 핀, 스트라이크, 스페어, 고치기 전과 뒤, 바뀌는 합계, 고친 까닭, 저장, 되돌리기. 상태는 default, frame, pins, changed, impossible, strike, spare, tenth, waiting-bonus, saved, undone, failed, offline. 바뀌는 합계를 먼저 보인다.",
      source: 'mobile/ScoreFix.tsx',
      Demo: ScoreFixDemo,
    },
    {
      id: "pin-jam",
      name: "핀 걸림",
      english: "Pin jam",
      description: "기계가 도는 채로 손을 넣지 않는다.",
      behavior: ["먼저 손님에게 공을 던지지 말라고 하고 레인을 멈추게 한다.", "정비를 배운 사람인지 묻고 아니면 뒤로 가지 않고 정비하는 사람을 부르게 한다.", "전원을 끄고, 자기 자물쇠를 걸고, 켜는 단추를 눌러 움직이지 않는 것을 본 차례대로 하나씩만 보인다.", "셋이 끝나기 전에는 들어가기를 보이지 않는다.", "들어간 사람이 있는 동안 그 이름표와 들어간 때를 가장 크게 두고 다른 사람이 다시 켜지 못하게 한다.", "자물쇠는 건 사람만 푼다.", "다시 켜기 전에 사람과 손, 연장이 모두 나왔는지 묻는다.", "레인 위로 걸어서 핀을 가지러 가지 않게 한다.", "두 번 걸리면 레인을 닫고 정비에 맡긴다.", "다쳤어요는 늘 보이고 누르면 전원을 끊고 119를 부르게 하며 낀 손을 잡아당기지 않게 한다.", "화면은 기계를 켜거나 끄지 않는다."],
      specs: [{ value: "정비를 배우지 않았으면", label: "뒤로 가지 않고 부름" }, { value: "들어간 사람이 있으면", label: "다시 켜기를 감춤" }],
      a11y: ["지금 할 일을 먼저 읽고 레인 번호와 들어간 사람을 이어 읽는다."],
      prompt: "핀 걸림(Pin jam): 레인 번호, 무슨 일, 손님 멈추기, 전원 끄기, 내 자물쇠, 눌러도 안 움직임, 들어간 사람, 사람과 손 나옴, 자물쇠 풀기, 다시 켜기, 정비 부르기, 다쳤어요. 상태는 default, stopped, not-trained, power-off, locked, tested, inside, clear, restarted, still-jammed, hurt, failed, offline. 눌러서 안 움직이는지 본다.",
      source: 'mobile/PinJam.tsx',
      Demo: PinJamDemo,
    },
    {
      id: "table-clock",
      name: "당구대 시간",
      english: "Table clock",
      description: "끝난 뒤에 값을 듣고 놀라지 않는다.",
      behavior: ["시작한 때와 친 시간, 지금 끝내면 낼 값을 함께 보인다.", "요금이 몇 분마다 오르는지 쓰고 다음 값까지 남은 분을 보인다.", "가게 탓으로 멈춘 시간은 빼고 뺐다고 쓴다.", "당구대를 옮기면 앞 대의 값과 새 대의 값을 따로 셈해 더한다.", "끝내기를 누른 때에 값을 멈추고 셈하는 동안 오르지 않게 한다.", "나눠 내기는 백 원까지 나누고 남는 돈을 누가 더 내는지 쓴다.", "누가 이겼는지 묻지 않고 돈을 건 내기를 돕는 말을 쓰지 않는다.", "한 사람이 다 내는 것은 그대로 고를 수 있다.", "요금은 앱이 넘긴다."],
      specs: [{ value: "가게 탓으로 멈췄으면", label: "그 시간을 뺌" }, { value: "백 원이 남으면", label: "누가 더 내는지 씀" }],
      a11y: ["당구대 번호와 친 시간, 지금 값, 한 사람 몫을 이어 읽는다.", "매분 읽지 않는다."],
      prompt: "당구대 시간(Table clock): 당구대 번호, 시작한 때, 친 시간, 요금, 지금 값, 멈춘 시간, 다음 값까지, 끝내기, 사람 수, 나눠 내기, 한 사람이 내기, 남는 돈. 상태는 default, playing, next-step, paused, moved, ended, split, one-pays, odd-won, paid, failed, offline. 다음 값까지 남은 분을 쓴다.",
      source: 'mobile/TableClock.tsx',
      Demo: TableClockDemo,
    },
    {
      id: "cue-check",
      name: "큐 살피기",
      english: "Cue check",
      description: "금 간 큐를 손님에게 내지 않는다.",
      behavior: ["큐를 길게 그리고 가죽 끝, 하얀 곳, 이음새, 몸통을 하나씩 짚어 묻는다.", "금이 가거나 가시가 일어난 큐는 다른 답과 상관없이 바로 빼 둔다.", "가죽이 닳아 얇거나 옆으로 퍼졌으면 손볼 것으로 보낸다.", "당구대에 천천히 굴려 끝이 흔들리는지 보게 하고, 굴려 보기는 어림이라고 쓴다.", "조금 흔들리는 것만으로는 버리지 않고 손볼 것으로 둔다.", "큐마다 번호로 적고 손본 뒤 다시 걸 때 무엇을 했는지 남긴다.", "손볼 것과 뺀 것은 걸이의 빈자리로 보인다.", "누가 망가뜨렸는지 묻지 않는다.", "가죽의 가장 얇은 두께는 앱이 넘긴다."],
      specs: [{ value: "금이 갔으면", label: "바로 빼 둠" }, { value: "조금 흔들리면", label: "버리지 않고 손볼 것으로" }],
      a11y: ["큐 번호와 지금 볼 곳, 나눈 결과를 이어 읽는다."],
      prompt: "큐 살피기(Cue check): 큐 번호, 큐 그림, 가죽 끝, 가죽 밑의 하얀 곳, 이음새, 굴려 보기, 괜찮음, 손보기, 빼 두기, 손볼 일, 다시 걸기. 상태는 default, checking, tip-worn, tip-spread, ferrule-cracked, joint-cracked, bent, good, to-fix, pulled, returned, failed, offline. 금부터 본다.",
      source: 'mobile/CueCheck.tsx',
      Demo: CueCheckDemo,
    },
    {
      id: "cloth-care",
      name: "당구대 천 손질",
      english: "Cloth care",
      description: "천을 둥글게 문질러 망가뜨리지 않는다.",
      behavior: ["당구대를 위에서 본 모양으로 그리고 한쪽 끝에서 반대쪽으로 가는 화살표를 줄마다 보인다.", "솔질한 줄을 누르면 옅게 칠하고 다음 줄을 짚는다.", "둥글게 문지르지 말라고 쓴다.", "솔질한 뒤에 약한 힘으로 빨아들이고, 공은 따뜻한 물과 순한 세제로 닦아 다 마른 뒤에 올린다.", "천에 물이나 세제를 뿌리지 않게 한다.", "음료를 쏟았으면 문지르지 말고 흰 천으로 눌러 빨아들이고 마를 때까지 그 대를 비운다.", "찢어진 곳은 그림에 자리를 짚어 남기고 천을 가는 일은 맡기게 한다.", "초크를 뿌리거나 닦는 가루를 함께 쓰라고 하지 않는다.", "손질할 때와 방향은 앱이 넘긴다."],
      specs: [{ value: "음료를 쏟으면", label: "눌러 빨아들이고 비워 둠" }, { value: "공이 젖었으면", label: "마른 뒤에 올림" }],
      a11y: ["지금 할 일과 방향, 남은 줄을 이어 읽는다."],
      prompt: "당구대 천 손질(Cloth care): 당구대 그림, 솔질 방향, 지금 할 줄, 빨아들이기, 공 닦기, 테두리 닦기, 젖은 곳, 찢어진 곳, 마지막으로 한 때, 다 했어요. 상태는 default, due, brushing, vacuum, balls, rails, wet-spot, torn, burn-mark, done, failed, offline. 한 방향으로 솔질한다.",
      source: 'mobile/ClothCare.tsx',
      Demo: ClothCareDemo,
    },
  ],
} satisfies KitGroup;
