import type { KitGroup } from '../types';
import { Demo as PrintFileDemo } from './PrintFile';
import { Demo as ProofSignDemo } from './ProofSign';
import { Demo as SheetFitDemo } from './SheetFit';
import { Demo as ColorHoldDemo } from './ColorHold';
import { Demo as FoldLineDemo } from './FoldLine';
import { Demo as CutterGuardDemo } from './CutterGuard';
import { Demo as WashAirDemo } from './WashAir';
import { Demo as BoxCountDemo } from './BoxCount';

// 인쇄소: WSDS 1.66.0 명세 예제.
export default {
  platform: 'mobile',
  group: '인쇄소',
  order: 140,
  items: [
    {
      id: "print-file",
      name: "받은 파일 보기",
      english: "Print file",
      description: "찍은 다음에 흰 줄이나 흐린 사진을 알지 않게 한다.",
      behavior: ["자를 선과 도련 선, 글자를 둘 선을 실제 비율로 그리고 지금 말하는 곳을 굵게 보인다.", "도련은 자를 선 밖으로 몇 mm가 나갔는지로 쓴다.", "사진은 놓인 크기에서 1인치에 점이 몇 개인지 셈하고 크게 늘리면 흐려진다고 쓴다.", "이상한 것을 하나씩 보이고 새 파일을 부탁할지, 손님이 이대로 좋다고 했는지를 고르게 한다.", "이대로 하면 무엇이 달라지는지 먼저 쓴다.", "빠진 글꼴은 이대로 두면 글자가 바뀌므로 이대로를 두지 않는다.", "직원이 몰래 고치지 않고 고칠 수 있는 것도 손님에게 물은 다음 고친다.", "부탁할 것은 모아서 한 번에 보낸다.", "화면은 파일이 좋다고 쓰지 않고 본 것에 이상이 없다고 쓴다.", "손님이 잘못 만들었다고 쓰지 않는다.", "읽지 못한 파일은 이상이 없는 것으로 치지 않는다.", "도련과 점 수의 기준은 앱이 넘긴다."],
      specs: [{ value: "글꼴이 빠졌으면", label: "새 파일을 부탁함" }, { value: "파일을 못 읽으면", label: "이상 없음으로 안 침" }],
      a11y: ["지금 말하는 곳과 이대로 하면 달라지는 점, 남은 수를 이어 읽는다."],
      prompt: "받은 파일 보기(Print file): 자를 크기, 도련, 자를 선, 글자 둘 곳, 사진 점 수, 색 종류, 빠진 글꼴, 손님이 한 답, 새 파일 부탁, 보낸 글. 상태는 default, checking, no-bleed, blurry-photo, near-edge, screen-color, font-missing, accepted-as-is, asking, asked, all-good, cannot-read, failed, offline. 부탁할 것을 모아 한 번에 보낸다.",
      source: 'mobile/PrintFile.tsx',
      Demo: PrintFileDemo,
    },
    {
      id: "proof-sign",
      name: "찍기 전에 확인받기",
      english: "Proof sign",
      description: "틀린 전화번호를 오백 장 찍지 않게 한다.",
      behavior: ["시안을 그리고 지금 읽을 줄 하나에 테두리를 둔다.", "전화번호와 값은 한 자씩 끊어 읽게 크게 쓴다.", "줄마다 맞아요와 달라요를 묻고 모두 맞음을 한 번에 누르는 단추를 두지 않는다.", "하나라도 다르면 고친 시안을 새 번호로 만들고 처음부터 다시 읽는다.", "앞 번호에서 한 답은 새 번호로 넘기지 않는다.", "확인한 사람과 시안 번호를 함께 남긴다.", "확인한 뒤에 하나라도 바뀌면 찍기를 멈추고 다시 확인받는다.", "화면의 색과 종이의 색이 다를 수 있다고 미리 말한다.", "손님이 확인했으니 가게는 책임이 없다고 쓰지 않는다.", "급하다고 해도 확인을 건너뛰는 단추를 두지 않는다.", "읽을 줄은 앱이 넘긴다."],
      specs: [{ value: "한 줄이라도 다르면", label: "새 번호로 처음부터" }, { value: "확인한 뒤에 바뀌면", label: "찍기를 멈춤" }],
      a11y: ["지금 읽을 줄의 이름과 내용을 끊어 읽고 남은 줄 수를 읽는다."],
      prompt: "찍기 전에 확인받기(Proof sign): 시안 번호, 읽을 줄, 이름, 전화, 주소, 여는 때, 값, 맞아요, 달라요, 확인한 사람, 고친 시안, 바뀐 뒤. 상태는 default, reading, digit-by-digit, wrong, fixing, new-version, all-read, sending, signed, changed-after, old-version, failed, offline. 바뀐 다음에는 처음부터 다시 읽는다.",
      source: 'mobile/ProofSign.tsx',
      Demo: ProofSignDemo,
    },
    {
      id: "sheet-fit",
      name: "종이에 앉히기",
      english: "Sheet fit",
      description: "종이가 모자라 찍다가 멈추지 않게 한다.",
      behavior: ["큰 종이를 비율대로 그리고 그 안에 한 개씩 앉힌 모습을 그린다.", "바로 앉힌 것과 돌려 앉힌 것을 모두 셈해 많이 들어가는 쪽을 먼저 보인다.", "접는 것이면 접는 선이 종이 결을 따라가는 쪽만 고르게 하고 적게 들어가도 까닭을 쓴다.", "기계가 물고 가는 자리는 비워 두고 따로 칠한다.", "필요한 장은 올림으로 셈하고 맞추면서 버릴 장을 따로 보인다.", "버릴 장을 0으로 두지 못하게 한다.", "가진 종이가 모자라면 찍기 전에 몇 장이 모자란지 가장 먼저 쓴다.", "모자라면 버릴 장을 줄여 맞추라고 하지 않는다.", "한 개가 종이보다 크면 셈하지 않고 큰 종이를 고르게 한다.", "종이 크기와 물리는 곳, 버릴 장은 앱이 넘긴다."],
      specs: [{ value: "접는 것이면", label: "결을 따라 앉힘" }, { value: "종이가 모자라면", label: "찍기 전에 말함" }],
      a11y: ["필요한 장 수와 한 장에 들어가는 수, 모자란 장을 이어 읽는다."],
      prompt: "종이에 앉히기(Sheet fit): 큰 종이, 물리는 곳, 한 개 크기, 가로 줄, 세로 줄, 돌려 앉히기, 종이 결, 버릴 장, 남은 종이, 모자란 장. 상태는 default, best-fit, turned, fold-needs-grain, quantity-up, spare, enough, paper-short, paper-added, does-not-fit, ready, offline. 버릴 장을 따로 보인다.",
      source: 'mobile/SheetFit.tsx',
      Demo: SheetFitDemo,
    },
    {
      id: "color-hold",
      name: "색 견주기",
      english: "Color hold",
      description: "앞장과 뒷장의 색이 달라지지 않게 한다.",
      behavior: ["찍은 수를 한 줄로 그리고 뽑아 본 곳마다 표시를 둔다.", "정한 장이 되면 한 장을 뽑으라고 하고 늘 손님이 좋다고 한 장과 견주게 한다.", "바로 앞에 뽑은 장과 견주지 않는다.", "견주기 전에 같은 불빛 아래 나란히 두었는지 묻는다.", "같아요, 달라요, 모르겠어요를 묻고 모르겠어요는 달라요와 같게 멈춘다.", "다르면 무슨 색이 진하거나 흐린지 고르게 하고 기계를 멈춘다.", "마지막으로 같았던 장 다음부터 지금까지를 따로 두게 하고 그 범위를 숫자로 쓴다.", "맞춘 다음 다시 뽑아 같아야 이어 찍는다.", "따로 둔 장은 좋은 장의 수에서 뺀다.", "좋다고 한 장이 없으면 찍지 않고 손님에게 확인받으러 간다.", "색이 약하다고 사람을 탓하지 않는다.", "뽑을 간격은 앱이 넘긴다."],
      specs: [{ value: "모르겠다고 하면", label: "멈추고 다시 봄" }, { value: "색이 달라졌으면", label: "같았던 장 다음부터 따로 둠" }],
      a11y: ["찍은 수와 뽑을 때까지 남은 장, 따로 둘 범위를 이어 읽는다."],
      prompt: "색 견주기(Color hold): 좋다고 한 장, 뽑은 장, 뽑을 때, 같은 불빛, 달라진 색, 진함, 흐림, 따로 둘 장, 다시 맞춤, 찍은 수. 상태는 default, running, pull-now, comparing, same, darker, lighter, not-sure, stopped, set-aside, adjusted, finished, no-ok-sheet, failed, offline. 늘 좋다고 한 장과 견준다.",
      source: 'mobile/ColorHold.tsx',
      Demo: ColorHoldDemo,
    },
    {
      id: "fold-line",
      name: "접는 선 잡기",
      english: "Fold line",
      description: "접은 곳이 터지지 않게 한다.",
      behavior: ["먼저 종이 한 장을 찢어 보게 하고 곧게 찢어졌는지 묻는다.", "모르겠다고 하면 결을 거스르는 것으로 본다.", "종이 그림에 결을 가는 줄로, 접는 선을 굵은 점선으로 그려 나란한지 엇갈리는지 보인다.", "결을 거스르거나 두껍거나 접는 선 위에 색이 진하면 먼저 눌러 자국을 내게 한다.", "누른 까닭을 모두 쓴다.", "자국을 냈으면 볼록 나온 쪽이 안으로 가게 접으라고 쓴다.", "모두 접기 전에 한 장을 접어 보고 터졌는지 묻는다.", "그냥 접어서 터지면 눌러 본다.", "눌러도 터지면 더 접지 않고 결을 따라 다시 앉히거나 종이를 바꿀지 손님에게 묻는다.", "터진 곳을 색으로 칠해 가리지 않는다.", "두꺼운 기준은 앱이 넘긴다."],
      specs: [{ value: "모르겠다고 하면", label: "먼저 누름" }, { value: "눌러도 터지면", label: "더 안 접고 물음" }],
      a11y: ["결과 접는 선이 나란한지, 할 일 하나, 까닭을 이어 읽는다."],
      prompt: "접는 선 잡기(Fold line): 종이 결, 찢어 보기, 두께, 접는 선 위의 색, 누름 자국, 볼록한 쪽, 접어 본 한 장, 터짐, 다시 앉히기, 종이 바꾸기. 상태는 default, tear-test, with-grain, against-grain, not-sure, heavy, ink-on-fold, score-first, plain-fold, testing, cracked, change-paper, ready, failed, offline. 한 장을 먼저 접어 본다.",
      source: 'mobile/FoldLine.tsx',
      Demo: FoldLineDemo,
    },
    {
      id: "cutter-guard",
      name: "재단기 쓰기 전에",
      english: "Cutter guard",
      description: "손이 들어간 채 칼이 내려오지 않게 한다.",
      behavior: ["쓰는 날 처음에 빛 막이의 왼쪽, 가운데, 오른쪽을 시험 막대로 가리고 한 손으로만 누르고 한 손을 떼어 본다.", "손을 넣어 시험하지 않게 쓰고 시험 막대로 하라고 쓴다.", "하나씩 묻고 모두 됐음을 한 번에 누르는 단추를 두지 않는다.", "멈추지 않거나 모르겠으면 나머지를 보지 않고 전원을 끄고 잠그고 꼬리표를 달게 한다.", "저절로 움직였으면 가장 먼저 멈추고 사람을 부르게 하고 다시 켜 보지 않게 한다.", "종이가 끼면 전원을 끄고 막대로 밀게 하며 손으로 빼지 않게 한다.", "칼은 배워서 맡은 사람만 바꾸고 칼집에 넣어 옮긴다.", "끼임을 풀거나 칼을 바꾼 다음에는 처음부터 다시 본다.", "화면은 기계를 켜거나 끄지 않고 기계가 괜찮다고 쓰지 않는다.", "누가 잘못 썼는지 묻지 않는다.", "볼 차례는 기계 설명서를 따르고 앱이 넘긴다."],
      specs: [{ value: "하나라도 안 멈추면", label: "전원을 끄고 잠금" }, { value: "칼을 바꾼 다음에는", label: "처음부터 다시 봄" }],
      a11y: ["지금 해 볼 것과 어떻게 되어야 하는지, 남은 수를 이어 읽는다.", "멈추지 않았으면 바로 읽는다."],
      prompt: "재단기 쓰기 전에(Cutter guard): 빛 막이, 시험 막대, 두 손 단추, 누름판, 칼, 전원, 자물쇠, 꼬리표, 막대, 칼집, 배운 사람, 다시 보기. 상태는 default, light-left, light-middle, light-right, one-hand, let-go, all-stopped, not-stopped, not-sure, locked, stuck-paper, power-off, blade-change, recheck, moved-alone, failed, offline. 모르겠으면 잠근다.",
      source: 'mobile/CutterGuard.tsx',
      Demo: CutterGuardDemo,
    },
    {
      id: "wash-air",
      name: "세척제 쓰기",
      english: "Wash air",
      description: "냄새에 쓰러지거나 걸레에 불이 붙지 않게 한다.",
      behavior: ["쓰기 전에 바람이 드나드는지, 불씨가 없는지, 장갑을 꼈는지, 통에 이름이 있는지를 하나씩 보게 한다.", "이름 없는 통은 냄새로 맞혀 보지 않고 쓰지 않는다.", "하나라도 빠지면 시작하는 단추를 열지 않는다.", "쓰는 동안에는 어지러워요 단추를 늘 가장 크게 둔다.", "누르면 물음 없이 하던 것을 두고 밖으로 나가게 한다.", "밖에서도 나아지지 않거나 쓰러졌으면 119를 보인다.", "나아졌어도 바람을 바꾸고 다른 사람과 함께 들어가게 한다.", "안에 쓰러진 사람을 혼자 들어가 끌어내지 않게 쓴다.", "엎질렀으면 불씨를 멀리하고 바람을 통하게 한 다음 닦는다.", "끝나면 걸레를 뚜껑 있는 쇠통에 넣고 통을 닫고 비누로 손을 씻는다.", "세척제로 손을 닦지 않게 한다.", "냄새가 약하니 괜찮다고 쓰지 않는다.", "볼 것과 전화번호는 앱이 넘긴다."],
      specs: [{ value: "어지러우면", label: "하던 것을 두고 나감" }, { value: "통에 이름이 없으면", label: "안 씀" }],
      a11y: ["볼 것과 남은 수를 이어 읽는다.", "어지러워요를 누르면 바로 나가라고 읽는다."],
      prompt: "세척제 쓰기(Wash air): 환풍기, 창문, 불씨, 장갑, 통 이름, 뚜껑, 걸레 통, 어지러움, 밖으로 나가기, 엎지름, 비누로 손 씻기. 상태는 default, before, no-label, fan-off, ready, washing, spilled, dizzy, outside, still-ill, call-119, after, rag-bin-open, done, failed, offline. 어지러우면 묻기 전에 나가게 한다.",
      source: 'mobile/WashAir.tsx',
      Demo: WashAirDemo,
    },
    {
      id: "box-count",
      name: "수 세어 내주기",
      english: "Box count",
      description: "모자란 채로 건네지 않게 한다.",
      behavior: ["상자를 하나씩 그리고 든 만큼 채워 보인다.", "상자마다 세었는지를 누르게 하고 안 센 상자가 있으면 맞다고 하지 않는다.", "모두 세면 더한 수를 주문한 수와 견준다.", "모자라면 몇 개인지 가장 크게 쓰고 더 찍기와 받은 만큼만 값 받기를 손님에게 묻게 한다.", "모자란 것을 말없이 건네거나 이 정도는 괜찮다고 쓰지 않는다.", "남으면 남은 것도 드리고 값을 더 받지 않는다고 쓴다.", "상자 겉에 안에 든 것 한 장을 붙이고 확인받은 시안과 같은지 본다.", "다르면 건네지 않는다.", "건넬 때는 찾는 사람에게 주문 번호 끝자리를 묻고 이름을 크게 부르지 않는다.", "누가 잘못 셌는지 쓰지 않는다.", "상자에 넣는 수와 모자람을 다루는 방법은 앱이 넘긴다."],
      specs: [{ value: "안 센 상자가 있으면", label: "맞다고 안 함" }, { value: "모자라면", label: "손님에게 먼저 말함" }],
      a11y: ["센 상자 수와 더한 수, 모자라거나 남는 수를 이어 읽는다."],
      prompt: "수 세어 내주기(Box count): 주문한 수, 상자, 상자마다 든 수, 센 상자, 모자란 수, 남는 수, 겉에 붙인 한 장, 확인받은 시안, 찾는 사람, 더 찍기. 상태는 default, counting, all-counted, short, over, reprint, less-paid, sample-check, sample-wrong, ready, given, failed, offline. 모자라면 먼저 말한다.",
      source: 'mobile/BoxCount.tsx',
      Demo: BoxCountDemo,
    },
  ],
} satisfies KitGroup;
