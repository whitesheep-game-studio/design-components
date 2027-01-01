import type { KitGroup } from '../types';
import { Demo as PuffStopDemo } from './PuffStop';
import { Demo as WetHaltDemo } from './WetHalt';
import { Demo as CodeFreeDemo } from './CodeFree';
import { Demo as ScrewMapDemo } from './ScrewMap';
import { Demo as HeatLiftDemo } from './HeatLift';
import { Demo as PartTellDemo } from './PartTell';
import { Demo as TwinCheckDemo } from './TwinCheck';
import { Demo as TradeLockDemo } from './TradeLock';

// 휴대폰 수리점: WSDS 1.74.0 명세 예제.
export default {
  platform: 'mobile',
  group: '휴대폰 수리점',
  order: 148,
  items: [
    {
      id: "puff-stop",
      name: "부푼 배터리 다루기",
      english: "Puff stop",
      description: "부푼 배터리를 누르거나 충전하다 불이 나는 일을 막는다.",
      behavior: ["세 가지 가운데 지금 보이는 것을 고르게 한다.", "불룩하기만 하면 충전기를 뺐는지, 모래를 담은 쇠통을 옆에 뒀는지, 플라스틱 도구와 장갑을 꺼냈는지 다 본 다음에만 꺼내기 단추를 연다.", "뜨겁거나 단내가 나면 열지 않고 탈 것이 없는 밖에 두게 하고, 식고 냄새가 없어진 다음 볼 것을 처음부터 다시 본다.", "연기가 나면 모두 나가게 하고 119에 걸게 하며 다시 들어가는 길을 두지 않는다.", "꺼낸 배터리는 쇠통에 따로 두고 폐전지 모으는 곳에 직접 가져가게 하며 우편으로 부치지 않게 한다.", "눌러서 펴는 길을 두지 않는다.", "볼 것과 전화번호는 앱이 넘긴다."],
      specs: [{ value: "뜨겁거나 냄새가 나면", label: "열지 않고 밖에 둠" }, { value: "연기가 나면", label: "나가서 119" }],
      a11y: ["배터리의 상태와 지금 할 일을 이어 읽는다.", "연기는 바로 읽는다."],
      prompt: "부푼 배터리 다루기(Puff stop): 폰 옆모습, 부푼 배터리, 들뜬 화면, 불룩함, 뜨거움, 단내, 연기, 꺼내기 전 볼 것, 모래 담은 쇠통, 폐전지 모으는 곳, 119. 상태는 default, bulging, checks-left, ready, lifting, in-sand, hot, cooled, smoke, offline. 뜨거우면 열지 않는다.",
      source: 'mobile/PuffStop.tsx',
      Demo: PuffStopDemo,
    },
    {
      id: "wet-halt",
      name: "젖은 폰 살리기",
      english: "Wet halt",
      description: "젖은 채로 켜거나 충전해 기판이 타는 일을 막는다.",
      behavior: ["무엇에 젖었는지 먼저 묻고 바닷물이나 음료면 오늘 씻게 한다.", "모르면 음료로 본다.", "단계는 앞의 것을 마친 다음에만 열린다.", "말린 시간이 정한 시간에 닿기 전에는 켜 보는 단추를 닫는다.", "쌀에 넣거나 뜨거운 바람을 쐬는 길을 두지 않는다.", "젖었던 배터리는 다시 끼우지 않고 새 배터리로 켜 본다.", "켜져도 나중에 꺼질 수 있다고 말하고 자료부터 옮기게 한다.", "안 켜지면 고친다고 약속하지 않는다.", "배터리가 뜨겁거나 부풀었으면 멈추고 부푼 배터리 차례로 보낸다.", "말리는 시간과 알코올 농도는 앱이 넘긴다."],
      specs: [{ value: "다 마르기 전에는", label: "켜 보지 않음" }, { value: "켜지면", label: "자료부터 옮김" }],
      a11y: ["몇 번째 단계인지와 지금 할 일을 이어 읽는다."],
      prompt: "젖은 폰 살리기(Wet halt): 열린 폰, 기판, 배터리와 선, 물방울, 무엇에 젖었는지, 다섯 단계, 말린 시간, 새 배터리, 켜짐, 안 켜짐, 부푼 배터리. 상태는 default, kind-unknown, salty, powered-off, unplugged, washed, drying, dry, works, dead, too-hot, offline. 켜기 전에 씻고 말린다.",
      source: 'mobile/WetHalt.tsx',
      Demo: WetHaltDemo,
    },
    {
      id: "code-free",
      name: "비밀번호 안 받기",
      english: "Code free",
      description: "비밀번호를 적어 두어 사진과 문자가 새어 나가는 일을 막는다.",
      behavior: ["여는 길을 고르기 전에 자료를 옮겨 뒀는지 묻고, 안 옮겼으면 지워질 수 있다고 말하게 한다.", "여는 길은 셋이다.", "손님이 수리 모드를 켜거나, 볼 때마다 손님이 풀거나, 화면이 안 켜지면 열지 않고 볼 수 있는 것만 본다.", "비밀번호를 적는 칸을 만들지 않는다.", "손님이 알려 주면 적지 않고 돌려주게 한다.", "확인할 때는 고친 데만 보고 사진과 문자를 열지 않는다.", "돌려줄 때 수리 모드는 손님이 직접 끈다."],
      specs: [{ value: "비밀번호를 알려 주면", label: "적지 않고 돌려줌" }, { value: "화면이 안 켜지면", label: "열지 않고 볼 것만 봄" }],
      a11y: ["여는 길과 가려진 것, 지금 할 일을 이어 읽는다."],
      prompt: "비밀번호 안 받기(Code free): 폰 화면과 가려진 칸, 자물쇠, 자료를 옮겼는지, 수리 모드, 손님, 꺼진 화면, 비밀번호 적힌 종이, 돌려주기, 직접 끄기. 상태는 default, not-saved, repair-mode, owner-unlocks, screen-dead, code-offered, checking, handed-back, offline. 손님이 직접 연다.",
      source: 'mobile/CodeFree.tsx',
      Demo: CodeFreeDemo,
    },
    {
      id: "screw-map",
      name: "나사 자리 지키기",
      english: "Screw map",
      description: "긴 나사를 짧은 자리에 돌려 넣어 기판을 뚫는 일을 막는다.",
      behavior: ["폰 그림과 같은 모양의 판에 뺀 자리대로 놓게 하고 나사마다 길이를 선으로 그린다.", "넣을 때는 자리 번호를 말하고 잰 길이를 고르게 한다.", "자리의 길이와 같아야 돌려 넣을 수 있다.", "길면 돌리지 말고 빼게 하고 짧으면 그 나사가 아니라고 말한다.", "길이를 고르기 전에는 맞는 길이를 먼저 말하지 않는다.", "나사가 없으면 덮지 않고 안부터 보게 하고, 못 찾으면 같은 길이를 새로 넣고 손님에게 말하게 한다.", "마지막에 남은 나사가 없는지 본다.", "자리와 길이는 앱이 넘긴다."],
      specs: [{ value: "자리보다 길면", label: "돌리지 않고 뺌" }, { value: "나사가 없으면", label: "덮지 않고 안을 봄" }],
      a11y: ["자리 번호와 잰 길이, 맞는지를 이어 읽는다."],
      prompt: "나사 자리 지키기(Screw map): 폰 그림과 나사 자리, 나사 놓는 판, 나사 길이, 넣을 자리, 긴 나사, 짧은 나사, 없는 나사, 새 나사, 남은 나사. 상태는 default, taking-out, putting-back, too-long, too-short, missing, replaced, all-in, offline. 길이를 재고 넣는다.",
      source: 'mobile/ScrewMap.tsx',
      Demo: ScrewMapDemo,
    },
    {
      id: "heat-lift",
      name: "화면 데워 열기",
      english: "Heat lift",
      description: "너무 데우거나 깊이 찔러 배터리와 선을 다치게 하는 일을 막는다.",
      behavior: ["데우기 전에 배터리를 정한 만큼 썼는지, 깨진 유리에 테이프를 붙였는지, 보안경을 썼는지 다 보게 한다.", "가장자리는 하나씩 데우고 만지기에 조금 뜨거운 데서 멈추게 한다.", "손을 못 댈 만큼 뜨거우면 식힌 다음 다시 한다.", "판은 정한 깊이보다 더 넣을 수 없고 선이 있는 쪽은 한도를 줄인다.", "안 떨어지면 더 깊이 찌르지 않고 다시 데운다.", "네 가장자리를 다 떼기 전에는 열게 하지 않는다.", "열 때는 선이 이어진 쪽을 남기고 책처럼 연다.", "깊이와 배터리 한도는 앱이 넘긴다."],
      specs: [{ value: "정한 깊이에 닿으면", label: "더 넣지 않음" }, { value: "손을 못 댈 만큼 뜨거우면", label: "식힌 다음 다시" }],
      a11y: ["지금 가장자리와 넣은 깊이, 한도를 이어 읽는다."],
      prompt: "화면 데워 열기(Heat lift): 폰 앞모습과 네 가장자리, 데우는 가장자리, 손으로 대어 봄, 너무 뜨거움, 옆에서 본 틈, 얇은 판, 넣은 깊이, 깊이 한도, 선이 있는 쪽, 깨진 유리. 상태는 default, checks-left, heating, too-hot, picking, at-limit, cable-side, stuck, all-open, offline. 안 떨어지면 다시 데운다.",
      source: 'mobile/HeatLift.tsx',
      Demo: HeatLiftDemo,
    },
    {
      id: "part-tell",
      name: "부품 알리기",
      english: "Part tell",
      description: "어떤 부품인지 모르고 고쳤다가 다투는 일을 막는다.",
      behavior: ["부품 셋을 나란히 놓고 값과 보증 기간을 같은 크기로 쓴다.", "값이 비싼 것을 먼저 권하지 않고 미리 골라 두지도 않는다.", "어떤 부품인지, 화면 빛깔이나 안내가 달라질 수 있는지, 물 막이가 처음 같지 않은지를 다 말한 다음에만 손님의 대답을 받는다.", "돈이 더 들면 멈추고 다시 묻고, 대답 전에는 이어 고치지 않는다.", "안 하기로 하면 처음대로 닫아 돌려준다.", "뗀 부품을 돌려받을지 묻는다.", "마지막에 부품 이름과 값과 보증을 적어 준다.", "부품과 값은 앱이 넘긴다."],
      specs: [{ value: "다른 점을 다 말하기 전에는", label: "고치지 않음" }, { value: "돈이 더 들면", label: "멈추고 다시 물음" }],
      a11y: ["부품 이름과 값, 보증, 아직 말하지 않은 것을 이어 읽는다."],
      prompt: "부품 알리기(Part tell): 부품 셋, 값, 보증 기간, 달라지는 점, 말한 것, 손님의 대답, 뗀 부품, 더 드는 돈, 안 하기로 함, 부품 이름을 적은 종이. 상태는 default, picked, untold, all-told, fixing, more-money, asked-again, declined, written, offline. 다른 점을 말한 다음 대답을 받는다.",
      source: 'mobile/PartTell.tsx',
      Demo: PartTellDemo,
    },
    {
      id: "twin-check",
      name: "맡길 때와 찾을 때 비교",
      english: "Twin check",
      description: "고치다 생긴 고장을 모르고 돌려주거나 전부터 그랬다고 다투는 일을 막는다.",
      behavior: ["맡길 때 여섯 가지를 손님과 같이 눌러 보고 됨, 안 됨, 못 봄으로 적는다.", "못 본 것은 됨으로 치지 않는다.", "고친 다음 같은 차례로 다시 눌러 보게 하고 맡길 때의 답을 함께 보인다.", "맡길 때 됐는데 지금 안 되는 것이 하나라도 있으면 돌려주기 전에 다시 열게 한다.", "못 고치면 맡길 때는 됐다고 그대로 말하게 한다.", "맡길 때 못 본 것이 안 되면 전부터 그랬는지 알 수 없다고 말하고 손님 탓을 하지 않는다.", "볼 것은 앱이 넘긴다."],
      specs: [{ value: "맡길 때 됐는데 지금 안 되면", label: "다시 열어 봄" }, { value: "맡길 때 못 봤으면", label: "알 수 없다고 말함" }],
      a11y: ["볼 것의 이름과 맡길 때의 답, 지금의 답을 이어 읽는다."],
      prompt: "맡길 때와 찾을 때 비교(Twin check): 볼 것 여섯, 맡길 때 줄, 찾을 때 줄, 됨, 안 됨, 못 봄, 새로 안 되는 것, 다시 열기, 그대로 말하기, 손님과 같이 보기. 상태는 default, before, not-seen, fixing, after, newly-broken, fixed-again, told, not-known, same, offline. 같은 것을 두 번 본다.",
      source: 'mobile/TwinCheck.tsx',
      Demo: TwinCheckDemo,
    },
    {
      id: "trade-lock",
      name: "중고폰 들이기 전에 보기",
      english: "Trade lock",
      description: "잠긴 폰이나 잃어버린 폰을 사거나 남의 사진이 남은 폰을 파는 일을 막는다.",
      behavior: ["조회, 잠금, 지우기, 값의 차례를 줄로 그리고 앞의 것을 마친 다음에만 뒤의 것을 연다.", "조회에서 분실이나 도난으로 나오면 사지 않고 돌려주되 훔쳤다고 말하지 않는다.", "조회가 안 되면 괜찮은 것으로 보지 않고 돈을 주지 않는다.", "계정은 손님이 직접 풀게 하고 비밀번호를 받지 않으며 잠금을 푸는 업체에 맡기지 않는다.", "지우는 것은 손님 앞에서 하고 유심과 카드를 빼게 한다.", "등급마다 값을 함께 보이고 깎은 까닭을 말한다.", "마지막에 산 날과 고유번호와 지웠다는 것을 적어 준다.", "등급과 값은 앱이 넘긴다."],
      specs: [{ value: "분실이나 도난으로 나오면", label: "사지 않고 돌려줌" }, { value: "계정이 잠겨 있으면", label: "풀릴 때까지 안 삼" }],
      a11y: ["몇 번째 단계인지와 막힌 까닭을 이어 읽는다."],
      prompt: "중고폰 들이기 전에 보기(Trade lock): 폰과 자물쇠, 네 단계 줄, 분실과 도난 조회, 조회 안 됨, 계정 잠금, 유심과 카드, 지우기, 등급과 값, 적어 주는 종이. 상태는 default, looked-up, reported, no-answer, locked, unlocked, erasing, erased, graded, paid, offline. 풀린 다음에 산다.",
      source: 'mobile/TradeLock.tsx',
      Demo: TradeLockDemo,
    },
  ],
} satisfies KitGroup;
