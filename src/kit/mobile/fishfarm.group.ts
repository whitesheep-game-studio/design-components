import type { KitGroup } from '../types';
import { Demo as FishAirDemo } from './FishAir';
import { Demo as RedTideDemo } from './RedTide';
import { Demo as FishLossDemo } from './FishLoss';
import { Demo as DrugWaitDemo } from './DrugWait';
import { Demo as SumpEnterDemo } from './SumpEnter';
import { Demo as PenWalkDemo } from './PenWalk';
import { Demo as PumpWetDemo } from './PumpWet';
import { Demo as DiverUpDemo } from './DiverUp';

// 양식장: WSDS 1.90.0 명세 예제.
export default {
  platform: 'mobile',
  group: '양식장',
  order: 164,
  items: [
    {
      id: "fish-air",
      name: "물속 산소",
      english: "Fish air",
      description: "산소가 모자란 물에 먹이를 주거나 새벽에 늦게 알아채 떼로 죽는 일을 막는다.",
      behavior: ["산소는 안 잼에서 시작하고, 재기 전에는 먹이 주기를 누를 수 없다.", "정한 수보다 적으면 먹이를 주지 않고 산소를 넣게 한다.", "물고기가 뻐끔거린다는 단추는 재기 전에도 누를 수 있고, 누르면 재는 것보다 먼저 산소를 넣게 한다.", "먹이를 멈추고, 산소를 틀고, 방울이 나오는 것까지 봐야 다시 잰다.", "기계가 안 돌면 멈춘 기계를 만지지 않고 비상 산소를 쓰게 하며, 그때까지 표시한 것은 지우고 다시 보게 한다.", "비상 산소도 없으면 옆 양식장과 수리 기사, 수산 부서에 전화하게 한다.", "다시 재서 맞을 때만 먹이를 준다.", "정한 수는 앱이 넘긴다."],
      specs: [{ value: "안 잰 산소는", label: "안 잼으로 보임" }, { value: "정한 수보다 적으면", label: "먹이를 안 줌" }],
      a11y: ["잰 산소, 정한 수보다 적은지, 한 것과 남은 것의 수를 이어 읽는다."],
      prompt: "물속 산소(Fish air): 수조, 물고기, 재는 기계, 공기 방울, 비상 산소통, 전화. 상태는 default, not-measured, low, measured, giving-air, all-done, machine-stopped, asking-help, feeding, offline. 뻐끔거리면 먼저 산소를 넣는다.",
      source: 'mobile/FishAir.tsx',
      Demo: FishAirDemo,
    },
    {
      id: "red-tide",
      name: "적조 때 할 일",
      english: "Red tide",
      description: "붉은 물을 그대로 들이거나 죽은 물고기를 바다에 버리는 일을 막는다.",
      behavior: ["물이 붉거나 갈색인지 먼저 묻고, 그렇거나 모르겠으면 붉은 것으로 본다.", "먹이를 멈추고 산소를 튼 다음에 바닷물을 덜 들이게 한다.", "산소 없이 물부터 막지 않는다.", "잘못 눌렀으면 알렸다고 하지 않고 물을 다시 본다.", "다 하면 수산 부서에 알리고, 물고기를 옮기거나 황토를 뿌리기 전에 물어보게 한다.", "물이 맑아질 때까지 산소를 켜 두고 기다린다.", "물고기가 죽었다는 단추를 모든 단계에 둔다.", "누르면 바다에 버리지 않고 알리게 하고, 알렸다고 누른 때만 앱에 전한다.", "그다음에는 하던 차례로 돌아간다.", "맑아지면 먹이를 조금씩 준다."],
      specs: [{ value: "모르겠으면", label: "붉은 것으로 봄" }, { value: "죽은 물고기는", label: "바다에 안 버림" }],
      a11y: ["물이 붉은지, 한 것과 남은 것의 수, 알렸는지를 이어 읽는다."],
      prompt: "적조 때 할 일(Red tide): 바다, 붉은 물, 수조, 공기 방울, 전화, 죽은 물고기. 상태는 default, looking, stopping, all-done, telling, waiting, fish-dead, clear, offline. 산소를 튼 다음 물을 덜 들인다.",
      source: 'mobile/RedTide.tsx',
      Demo: RedTideDemo,
    },
    {
      id: "fish-loss",
      name: "떼죽음 신고",
      english: "Fish loss",
      description: "병으로 죽은 물고기를 옮기거나 묻어 병이 퍼지는 일을 막는다.",
      behavior: ["죽은 수는 안 셈에서 시작하고 밖에서 대강 세게 한다.", "까닭을 분명히 아는지 묻고, 병 같거나 모르겠으면 시·군·구에 바로 알리게 한다.", "까닭을 찾느라 미루지 않는다.", "알린 다음에는 죽은 물고기도 산 물고기도 옮기지 않고 뜰채와 장화를 따로 두게 한다.", "검사한 분이 치우는 방법을 알려 줬다고 해야 치우기로 간다.", "아직이거나 모르겠으면 그대로 둔다.", "까닭을 알아도 치우는 방법은 수산 부서에 물어보게 한다.", "까닭을 안다고 했거나 알려 줬다고 잘못 눌렀으면 앞으로 돌아간다.", "더 죽는다는 단추를 까닭을 안 다음과 마친 다음에도 둔다."],
      specs: [{ value: "까닭을 모르면", label: "바로 알림" }, { value: "알려 주기 전에는", label: "안 옮김" }],
      a11y: ["센 수, 알렸는지, 옮겨도 되는지를 이어 읽는다."],
      prompt: "떼죽음 신고(Fish loss): 수조, 죽은 물고기, 센 수, 줄, 검사하는 분, 상자. 상태는 default, not-counted, counted, asking-cause, cause-known, telling, keeping, all-done, waiting-inspector, clearing, closed, offline. 그대로 두고 알린다.",
      source: 'mobile/FishLoss.tsx',
      Demo: FishLossDemo,
    },
    {
      id: "drug-wait",
      name: "약 먹인 뒤 출하",
      english: "Drug wait",
      description: "약이 남은 물고기가 팔리는 일을 막는다.",
      behavior: ["기다릴 날은 안 봄에서 시작하고, 봉지에서 읽어 넣어야 센다.", "봉지에 우리 물고기가 없거나 봉지가 없으면 수산질병관리사에게 물어 날수를 알아보게 한다.", "마지막으로 먹인 날부터 세고, 날이 다 지나야 다음으로 간다.", "물이 차면 더 길 수 있다고 알린다.", "약을 또 먹였거나 모르겠다는 단추를 내보낼 때까지 둔다.", "누르면 날수를 비우고 봉지를 다시 보게 한 다음 0일부터 센다.", "다른 약이면 날수도 다르다.", "잘못 눌렀으면 세던 날을 그대로 둔다.", "뜰채, 상자와 먹이에 약이 닿았는지 묻고, 그렇거나 모르겠으면 씻거나 다른 것을 쓰게 한다.", "내보내기 전에 약 이름과 날짜를 적게 한다.", "날수를 미리 넣어 두지 않는다."],
      specs: [{ value: "날수는", label: "봉지에서 읽음" }, { value: "약을 또 먹이면", label: "봉지부터 다시 봄" }],
      a11y: ["기다릴 날과 지난 날, 내보내도 되는지를 이어 읽는다."],
      prompt: "약 먹인 뒤 출하(Drug wait): 약 봉지, 물고기, 기다릴 날, 지난 날, 뜰채, 상자, 적은 종이. 상태는 default, label-unread, other-fish, waiting, days-over, counting-again, looking-tools, washing, shipping, shipped, offline. 봉지에 적힌 날을 센다.",
      source: 'mobile/DrugWait.tsx',
      Demo: DrugWaitDemo,
    },
    {
      id: "sump-enter",
      name: "저수조 들어가기",
      english: "Sump enter",
      description: "산소가 없거나 가스가 찬 저수조에서 쓰러지고, 구하러 간 분까지 쓰러지는 일을 막는다.",
      behavior: ["물, 펌프 전기, 남은 물, 밖에 있을 분을 다 챙겨야 재기로 간다.", "산소는 안 잼에서 시작하고, 정한 수보다 낮으면 바람을 넣게 한다.", "산소가 맞아도 황화수소를 묻고, 아니거나 모르겠으면 들어가지 않는다.", "바람을 넣은 다음에는 잠그는 것부터 다시 본다.", "안에 있는 동안 어지럽거나 냄새가 난다는 단추를 둔다.", "안에 있는 분이 대답이 없다는 단추는 잠그기 전부터 모두 나온 다음 사람 수를 셀 때까지 둔다.", "대답이 없으면 들어가지 않고 전화하게 하며, 줄을 맸으면 밖에서 당기게 한다.", "꺼냈다고 잘못 눌렀으면 다시 대답이 없는 차례로 돌아간다.", "나온 분이 아프거나 모르겠으면 전화한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "정한 수, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "대답이 없으면", label: "아무도 안 들어감" }, { value: "모르겠으면", label: "바람을 넣음" }],
      a11y: ["한 것과 남은 것의 수, 잰 산소, 들어가도 되는지를 이어 읽는다."],
      prompt: "저수조 들어가기(Sump enter): 저수조, 물 들어오는 관, 자물쇠, 재는 기계, 바람 넣는 기계, 줄, 밖에 있는 분, 전화. 상태는 default, locking, all-locked, not-measured, thin-air, air-fits, asking-gas, blowing-air, inside, everyone-out, no-answer, calling, pressing, closed, offline. 밖에서 재고 한 분이 밖에 남는다.",
      source: 'mobile/SumpEnter.tsx',
      Demo: SumpEnterDemo,
    },
    {
      id: "pen-walk",
      name: "가두리 발판",
      english: "Pen walk",
      description: "조끼 없이 혼자 나가거나, 빠진 분을 구하러 뛰어들어 함께 빠지는 일을 막는다.",
      behavior: ["구명조끼, 함께 나갈 분, 줄 달린 구명튜브, 사다리 자리를 다 챙겨야 나간다.", "발판이 흔들리면 밟지 않고 막은 다음 알리게 한다.", "바람이 세지면 하던 일을 두고 뭍으로 오게 한다.", "물에 빠졌다는 단추를 챙기는 동안부터 돌아온 다음까지 둔다.", "누르면 뛰어들지 않고 구명튜브를 던지게 한다.", "안 보이거나 못 올리면 전화하고, 한 분은 그 자리를 계속 가리키게 한다.", "올린 다음에는 깨어서 말하는지 묻고, 아니거나 모르겠으면 전화한다.", "맞으면 젖은 옷을 벗기고 덮어 주며, 기침하거나 졸거나 떠는지 계속 보게 한다.", "그 뒤에 기침하거나 졸려 해도 전화한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "나가기 전에", label: "조끼를 채움" }, { value: "빠지면", label: "안 뛰어듦" }],
      a11y: ["챙긴 것과 남은 것의 수, 물 밖으로 올렸는지를 이어 읽는다."],
      prompt: "가두리 발판(Pen walk): 구명조끼, 발판, 난간, 구명튜브와 줄, 사다리, 빠진 분, 담요, 전화. 상태는 default, preparing, all-ready, on-boards, board-loose, back-to-land, fell-in, out-of-reach, asking-body, warming, calling, pressing, returned, offline. 구명튜브를 던진다.",
      source: 'mobile/PenWalk.tsx',
      Demo: PenWalkDemo,
    },
    {
      id: "pump-wet",
      name: "물속 펌프",
      english: "Pump wet",
      description: "전기가 흐르는 물에 손을 넣거나, 감전된 분을 잡다가 함께 감전되는 일을 막는다.",
      behavior: ["차단기, 자물쇠, 눌러 보기, 검전기를 다 해야 펌프를 꺼낸다.", "전선을 잡고 당기지 않게 한다.", "전선이 벗겨졌거나 모르겠으면 끈 채로 두고 기사를 부른다.", "다시 켜기 전에 모두 물 밖에 있는지 묻는다.", "차단기가 떨어지면 다시 올리지 않는다.", "감전됐다는 단추를 모든 차례에 둔다.", "누르면 만지지 말고 전기부터 끄게 하고, 못 끄면 떨어져서 전화하게 한다.", "물 밖으로 옮긴 다음 몸을 묻고, 나아 보여도 그날 병원에 가게 한다.", "아니거나 모르겠으면 전화한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "맡긴 다음에도 기사가 볼 때까지 켜지 않는다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "만지기 전에", label: "전기를 끄고 잠금" }, { value: "나아 보여도", label: "병원에 감" }],
      a11y: ["전기를 껐는지, 한 것과 남은 것의 수, 만져도 되는지를 이어 읽는다."],
      prompt: "물속 펌프(Pump wet): 차단기, 자물쇠와 표, 검전기, 펌프, 전선, 물, 감전된 분, 전화. 상태는 default, cutting-power, all-cut, lifting, asking-out-of-water, trying, left-off, shocked, cannot-cut, asking-body, hospital, calling, pressing, running, offline. 눌러 봐서 안 돌 때 만진다.",
      source: 'mobile/PumpWet.tsx',
      Demo: PumpWetDemo,
    },
    {
      id: "diver-up",
      name: "잠수하고 나온 분",
      english: "Diver up",
      description: "급히 올라오거나, 저린 것을 참고 다시 물에 들어가는 일을 막는다.",
      behavior: ["함께 들어갈 분, 공기, 표, 배에 둔 산소를 다 봐야 들어간다.", "정한 시간이 되면 일이 남았어도 올라오게 알린다.", "천천히 올라와 정한 깊이에서 정한 만큼 쉬게 한다.", "빨리 올라왔거나 안 멈췄으면 물에 다시 넣지 않고 몸부터 묻는다.", "그 일은 기억해서, 아픈 데가 없어도 그날 잠수병을 보는 병원에 물어보게 한다.", "아프거나 저리거나 어지럽거나 모르겠으면 전화하고, 산소를 주고 눕힌다.", "나아지려고 다시 물에 들어가지 않는다.", "아픈 데가 없어도 그날은 다른 분과 있게 하고, 이제 아프다는 단추를 둔다.", "안 올라오거나 방울이 안 보인다는 단추를 물속에 있는 동안 둔다.", "누르면 전화하고 혼자 찾으러 들어가지 않는다.", "찾았다고 잘못 눌렀으면 찾는 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "한 분을 맡긴 다음에는 함께 들어간 분이 올라왔는지, 아픈 데가 없는지 묻는다.", "마친 다음에도 이제 아프다는 단추를 둔다.", "시간, 깊이, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "정한 시간이 되면", label: "올라오게 알림" }, { value: "아프거나 모르겠으면", label: "다시 안 들어감" }],
      a11y: ["물속에 있은 시간과 정한 시간, 지금 할 일을 이어 읽는다."],
      prompt: "잠수하고 나온 분(Diver up): 잠수하는 분, 공기통, 배, 방울, 줄, 시간, 산소 마스크, 전화. 상태는 default, checking, all-seen, under-water, time-to-rise, rising, resting, rested, asking-body, asking-partner, watching, came-up-fast, not-seen, calling, pressing, closed, offline. 저리면 산소를 주고 전화한다.",
      source: 'mobile/DiverUp.tsx',
      Demo: DiverUpDemo,
    },
  ],
} satisfies KitGroup;
