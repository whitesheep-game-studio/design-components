import type { KitGroup } from '../types';
import { Demo as HeatStayDemo } from './HeatStay';
import { Demo as KilnAirDemo } from './KilnAir';
import { Demo as BathWaterDemo } from './BathWater';
import { Demo as BathFaintDemo } from './BathFaint';
import { Demo as NightStayDemo } from './NightStay';
import { Demo as BathSideDemo } from './BathSide';
import { Demo as LockerOpenDemo } from './LockerOpen';
import { Demo as ScrubTurnDemo } from './ScrubTurn';

// 찜질방·목욕탕: WSDS 1.62.0 명세 예제.
export default {
  platform: 'mobile',
  group: '찜질방·목욕탕',
  order: 136,
  items: [
    {
      id: "heat-stay",
      name: "뜨거운 방 지켜보기",
      english: "Heat stay",
      description: "뜨거운 방에서 잠들거나 쓰러지지 않게 한다.",
      behavior: ["정한 시간이 지난 사람을 가장 먼저 보이고 손목 번호로 부르게 한다.", "자고 있으니 두라고 쓰지 않는다.", "두 번 불러도 대답이 없거나 말이 이상하면 다른 일을 건너뛰어 119를 보이고, 방 밖 시원한 데로 옮기게 한다.", "깨어나지 않은 사람에게 물을 먹이라고 쓰지 않는다.", "나온 사람은 물을 마시고 쉰 뒤에 다시 들어가게 한다.", "들어가기 전에는 술, 열, 심장과 혈압, 어린아이인지를 묻고 하나라도 있으면 뜨겁지 않은 방을 알린다.", "모르겠다는 답을 없다는 답으로 세지 않는다.", "오래 있을수록 좋다고 쓰지 않는다.", "방 온도가 정한 온도를 넘으면 새 사람을 들이지 않는다.", "술 마신 사람을 나무라는 말을 쓰지 않는다.", "화면은 저절로 전화하지 않는다.", "시간과 온도, 물음은 앱이 넘긴다."],
      specs: [{ value: "정한 시간이 지난 사람이 있으면", label: "다른 일보다 먼저 부름" }, { value: "불러도 대답이 없으면", label: "옮기고 119" }],
      a11y: ["방 이름과 온도, 안에 있는 사람 수, 가장 오래 있은 사람의 시간을 이어 읽는다.", "대답이 없으면 바로 읽는다."],
      prompt: "뜨거운 방 지켜보기(Heat stay): 뜨거운 방, 온도, 안에 있는 사람, 들어간 시간, 정한 시간, 들어가기 전 물음, 부르기, 대답, 데리고 나오기, 물, 쉬는 곳, 119. 상태는 default, all-fine, time-near, time-over, calling, no-answer, carried, call-emergency, came-out, asked, not-today, too-hot, failed, offline. 오래 있은 사람부터 부른다.",
      source: 'mobile/HeatStay.tsx',
      Demo: HeatStayDemo,
    },
    {
      id: "kiln-air",
      name: "불가마 공기 보기",
      english: "Kiln air",
      description: "냄새 없는 가스에 여럿이 쓰러지지 않게 한다.",
      behavior: ["숫자가 정한 만큼 오르거나 경보가 울리면 다른 일을 접고 모두 밖으로 내보내게 한다.", "경보를 끄는 단추를 먼저 보이지 않는다.", "한 사람이라도 머리가 아프거나 어지럽다고 하면 숫자가 낮아도 모두 내보낸다.", "까닭을 찾으러 안으로 들어가게 하지 않는다.", "문과 창을 여는 일은 나가는 길에 있는 것만 하게 한다.", "밖에서 들어간 사람 수와 나온 사람 수를 맞추고, 모자라면 직원이 찾으러 들어가지 않고 119에 그 수를 알리게 한다.", "나온 뒤 나아져도 병원에서 보게 한다고 쓴다.", "소방이나 가스를 보는 사람이 됐다고 하고 다시 잰 숫자가 낮을 때만 다시 여는 단추를 보인다.", "재는 기계가 꺼졌으면 괜찮다고 쓰지 않고 방을 닫는다.", "냄새로 알 수 있다고 쓰지 않는다.", "화면은 저절로 전화하지 않는다.", "숫자와 전화번호는 앱이 넘긴다."],
      specs: [{ value: "숫자가 정한 만큼 올랐으면", label: "모두 밖으로" }, { value: "재는 기계가 꺼졌으면", label: "방을 닫음" }],
      a11y: ["방 이름과 숫자, 정한 숫자를 넘었는지, 아직 안 나온 사람 수를 이어 읽는다.", "경보가 울리면 바로 읽는다."],
      prompt: "불가마 공기 보기(Kiln air): 가마 방, 일산화탄소 숫자, 정한 숫자, 재는 때, 환기, 경보, 머리 아픈 사람, 모두 내보내기, 사람 세기, 119, 다시 재기, 다시 열기. 상태는 default, fine, rising, alarm, headache, leaving, counting, missing, called, waiting, measured, reopened, no-sensor, failed, offline. 내보낸 다음 까닭을 찾는다.",
      source: 'mobile/KilnAir.tsx',
      Demo: KilnAirDemo,
    },
    {
      id: "bath-water",
      name: "탕 물 재기",
      english: "Bath water",
      description: "데거나 병을 옮기지 않게 한다.",
      behavior: ["탕마다 온도와 농도를 따로 재고 모두 괜찮음을 한 번에 누르는 단추를 두지 않는다.", "하나라도 폭을 벗어나면 그 탕에서 사람을 나오게 하고 닫은 것을 본 뒤에 고치는 일을 보인다.", "물이 흐리면 약을 더 넣지 않고 물을 갈게 한다.", "약이 진하면 물을 더하고 기다리게 하며 다른 약으로 맞추지 않는다.", "약을 사람이 든 탕에 바로 붓지 않게 하고 다른 세제와 섞지 않는다고 쓴다.", "정한 만큼 기다린 뒤 다시 재서 맞을 때만 연다.", "손을 넣어 본 느낌으로 온도를 적지 못하게 한다.", "냄새가 나니 소독이 잘 됐다고 쓰지 않는다.", "한 해 한 번 받는 균 검사 날이 지났으면 따로 알린다.", "잰 숫자는 고쳐 적지 않고 다시 잰 것을 아래에 더한다.", "폭과 기다릴 시간은 앱이 넘긴다."],
      specs: [{ value: "숫자가 폭을 벗어났으면", label: "그 탕만 닫음" }, { value: "물이 흐리면", label: "약을 더 넣지 않고 물을 갈음" }],
      a11y: ["탕 이름과 온도, 농도, 맑은지, 닫혔는지를 이어 읽는다."],
      prompt: "탕 물 재기(Bath water): 탕, 온도, 소독약 농도, 맑은지, 정한 폭, 닫음, 사람 나오게 하기, 물 갈기, 다시 재기, 적은 때, 균 검사 날. 상태는 default, not-measured, fine, too-hot, too-cold, too-weak, too-strong, cloudy, closed, waiting, measured-again, all-done, test-due, failed, offline. 맞지 않는 탕만 닫는다.",
      source: 'mobile/BathWater.tsx',
      Demo: BathWaterDemo,
    },
    {
      id: "bath-faint",
      name: "탕에서 쓰러진 사람",
      english: "Bath faint",
      description: "물속에 있는 시간을 줄인다.",
      behavior: ["얼굴을 물 밖으로 내는 일을 맨 먼저 보이고 119는 다른 사람을 가리켜 부르게 한다.", "물에 있는 채로 가슴을 누르게 하지 않는다.", "대답과 숨을 차례로 묻고 모르겠다는 답은 숨이 없는 것으로 다룬다.", "숨이 없으면 가슴 누르기를 바로 보이고, 배운 사람은 숨 불어 넣기도 함께 하게 하며, 못 하면 누르기만 이어 가게 한다.", "자동심장충격기를 가지러 가느라 누르기를 멈추지 않으며 가슴의 물기를 닦고 붙이게 한다.", "숨을 쉬면 옆으로 눕히고 곁에서 계속 본다.", "깨어났어도 다시 탕에 들이지 않고 병원에서 보게 한다.", "깨어나지 않은 사람에게 마실 것을 주지 않는다.", "몸을 가리고 둘레 사람을 물러나게 하며 사진을 찍지 않게 한다.", "까닭을 짐작해 적지 않는다.", "화면은 저절로 전화하지 않는다.", "전화번호와 누르는 빠르기는 앱이 넘긴다."],
      specs: [{ value: "얼굴이 물속에 있으면", label: "물 밖으로 먼저" }, { value: "숨을 쉬는지 모르겠으면", label: "숨이 없는 것으로 다룸" }],
      a11y: ["지금 할 일 하나를 크게 쓰고 바로 읽는다.", "남은 차례는 다음에 읽는다."],
      prompt: "탕에서 쓰러진 사람(Bath faint): 물속, 물 밖, 부르기, 대답, 숨, 119, 가슴 누르기, 숨 불어 넣기, 자동심장충격기, 덮기, 식히기, 구급대, 적어 두기. 상태는 default, in-water, out, answering, not-answering, breathing, not-breathing, called, pressing, aed, cooling, handed-over, noted, failed, offline. 물 밖으로 옮기고 숨을 본다.",
      source: 'mobile/BathFaint.tsx',
      Demo: BathFaintDemo,
    },
    {
      id: "night-stay",
      name: "밤에 온 청소년",
      english: "Night stay",
      description: "청소년을 밤거리로 그냥 돌려보내지 않게 한다.",
      behavior: ["제한 시간이 아니면 묻지 않고 들인다.", "제한 시간이면 나이를 신분증으로 보고 생김새로 어림하지 않는다.", "보호자와 함께 왔거나 동의서가 있고 보호자가 전화로 맞다고 할 때만 들인다.", "동의서의 전화번호로 청소년이 아니라 직원이 건다.", "전화를 받지 않으면 동의한 것으로 세지 않는다.", "들일 수 없어도 바로 내보내지 않고 밝은 곳에서 보호자를 기다리게 한다.", "집에 가기 무섭다고 하거나 다친 데가 보이면 보호자에게 걸기 전에 청소년전화나 112를 보인다.", "까닭을 캐묻거나 나무라지 않는다.", "낮에 들어온 청소년에게는 제한 시간이 되기 전에 미리 알린다.", "다른 손님 앞에서 나이를 크게 부르지 않는다.", "신분증 사진을 찍어 두지 않는다.", "화면은 저절로 전화하지 않는다.", "시간과 나이, 전화번호는 앱이 넘긴다."],
      specs: [{ value: "보호자가 전화를 안 받으면", label: "동의한 것으로 세지 않음" }, { value: "집에 가기 무섭다고 하면", label: "청소년전화와 112부터" }],
      a11y: ["지금 때와 제한 시간, 들일 수 있는지와 까닭, 다음 할 일을 이어 읽는다."],
      prompt: "밤에 온 청소년(Night stay): 지금 때, 제한 시간, 나이, 신분증, 함께 온 어른, 출입동의서, 보호자 전화, 맞춰 보기, 나갈 때, 기다릴 곳, 청소년전화, 112. 상태는 default, daytime, asking, with-guardian, paper, calling, agreed, not-agreed, no-answer, waiting, picked-up, hurt-or-afraid, leaving-time, failed, offline. 기다릴 곳을 준다.",
      source: 'mobile/NightStay.tsx',
      Demo: NightStayDemo,
    },
    {
      id: "bath-side",
      name: "아이 탕 고르기",
      english: "Bath side",
      description: "나이가 넘은 아이가 다른 탕에 들어가지 않게 한다.",
      behavior: ["태어난 해와 달로 달수를 세고 키나 몸집으로 어림하지 않는다.", "정한 달수가 되기 전이면 함께 온 어른과 같은 탕에 갈 수 있다고 쓴다.", "넘었으면 아이와 성별이 같은 탕과 그 탕에 함께 갈 어른이 있는지를 묻는다.", "함께 갈 어른이 없으면 아이 혼자 탕에 보내지 않고 가족 욕실이나 샤워실을 먼저 보인다.", "직원이 아이를 씻겨 주겠다고 쓰지 않는다.", "태어난 달을 모르면 넘은 것으로 다루고 까닭을 함께 쓴다.", "곧 넘을 아이는 다음에 올 때 달라진다고 알린다.", "다른 손님이 듣는 데서 아이의 나이를 따지지 않는다.", "장애가 있거나 도움이 필요한 사람은 이 규칙으로 막지 않고 가족 욕실을 먼저 이어 준다.", "신분증이나 등본 사진을 남기지 않는다.", "달수는 앱이 넘긴다."],
      specs: [{ value: "정한 달수를 넘었으면", label: "성별이 같은 탕으로" }, { value: "함께 갈 어른이 없으면", label: "가족 욕실부터" }],
      a11y: ["아이의 달수와 갈 수 있는 탕, 함께 갈 어른이 있는지를 이어 읽는다."],
      prompt: "아이 탕 고르기(Bath side): 태어난 달, 달수, 정한 달수, 같은 탕, 다른 탕, 함께 온 어른, 가족 욕실, 혼자 가는 아이, 돕는 직원, 물 깊이, 나오는 때. 상태는 default, asking, under-age, near-age, over-age, same-side, family-room, alone, helped, not-sure, came-out, failed, offline. 태어난 달로 센다.",
      source: 'mobile/BathSide.tsx',
      Demo: BathSideDemo,
    },
    {
      id: "locker-open",
      name: "열쇠 잃은 장 열기",
      english: "Locker open",
      description: "남의 장을 열어 주지 않게 한다.",
      behavior: ["장을 열기 전에 안에 든 것을 손님이 먼저 말하게 하고 직원이 본 것을 먼저 말하지 않는다.", "두 가지 넘게 듣기 전에는 여는 단추를 보이지 않는다.", "직원 한 사람이 혼자 열지 못하고 함께 볼 직원을 고르게 한다.", "열고 나서는 말한 것이 있는지만 맞춰 보고 다른 물건을 뒤지지 않는다.", "다르면 물건을 건네지 않고 다시 잠그며, 손님을 도둑으로 여기는 말을 쓰지 않고 번호를 잘못 알았는지부터 묻는다.", "맞으면 물건을 다 꺼내게 하고 잃은 열쇠를 막은 뒤 다른 장을 준다.", "잃은 열쇠로 연 때가 남았으면 그 때를 알린다.", "없어진 물건이 있다고 하면 직원이 물어 주겠다고 쓰지 않고 있는 그대로 적고 112를 보인다.", "귀중품은 들어올 때 맡기라고 미리 알린다.", "물건 사진을 찍어 두지 않는다.", "물을 수와 번호는 앱이 넘긴다."],
      specs: [{ value: "말한 것과 안에 든 것이 다르면", label: "다시 잠금" }, { value: "직원이 한 명뿐이면", label: "함께 볼 사람을 부름" }],
      a11y: ["장 번호와 들은 물건, 맞는지, 열쇠가 바뀌었는지를 이어 읽는다."],
      prompt: "열쇠 잃은 장 열기(Locker open): 장 번호, 들어온 때, 안에 든 것, 먼저 말한 것, 함께 여는 직원, 열어 보기, 맞음, 다름, 다시 잠금, 새 열쇠, 막은 열쇠, 적어 두기. 상태는 default, asking, told, two-staff, opened, matched, different, locked-again, key-changed, key-found, police, noted, failed, offline. 안에 든 것을 먼저 듣는다.",
      source: 'mobile/LockerOpen.tsx',
      Demo: LockerOpenDemo,
    },
    {
      id: "scrub-turn",
      name: "때밀이 차례",
      english: "Scrub turn",
      description: "피부가 다치거나 옮지 않게 한다.",
      behavior: ["앞 손님이 쓴 침대를 닦고 새 때수건을 꺼냈다고 한 뒤에만 다음 손님을 부르는 단추를 보인다.", "부르고 나면 상처, 햇볕에 탄 데, 피부병, 피를 묽게 하는 약을 묻고 하나라도 있으면 그 자리는 밀지 않게 한다.", "온몸에 번졌거나 잘 모르겠으면 오늘은 밀지 않고 돈을 돌려주게 한다.", "처음에는 약하게 밀고 아픈지 묻게 하며, 아프다고 하면 까닭을 묻기 전에 멈춘다.", "붉을수록 잘 밀린 것이라고 쓰지 않는다.", "피가 나면 멈추고 눌러 멎게 하고, 쓴 때수건을 버리고 침대를 다시 닦게 한다.", "자주 밀라고 권하지 않는다.", "끝나면 천천히 앉았다가 서게 하고 바닥의 물기를 닦게 한다.", "손님은 이름 대신 장 번호로 부른다.", "때수건을 두 사람에게 쓰지 못하게 한다.", "물음과 걸리는 시간은 앱이 넘긴다."],
      specs: [{ value: "침대를 아직 안 닦았으면", label: "다음 손님을 부르지 않음" }, { value: "손님이 아프다고 하면", label: "까닭을 묻기 전에 멈춤" }],
      a11y: ["침대마다 어디까지 했는지와 다음 손님 번호, 밀지 않을 자리를 이어 읽는다."],
      prompt: "때밀이 차례(Scrub turn): 침대, 닦음, 새 때수건, 다음 손님, 기다리는 시간, 피부에 상처, 피부병, 약한 피부, 세기, 멈춤, 피가 남, 끝남, 물기 닦기. 상태는 default, bed-dirty, bed-clean, next, asking, skin-hurt, gentle, going, stopped, bleeding, done, no-one, all-busy, failed, offline. 닦은 다음에 부른다.",
      source: 'mobile/ScrubTurn.tsx',
      Demo: ScrubTurnDemo,
    },
  ],
} satisfies KitGroup;
