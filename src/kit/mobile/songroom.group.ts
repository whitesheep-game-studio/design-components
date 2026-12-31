import type { KitGroup } from '../types';
import { Demo as SongStopDemo } from './SongStop';
import { Demo as DrinkBringDemo } from './DrinkBring';
import { Demo as SongTimeDemo } from './SongTime';
import { Demo as MicCareDemo } from './MicCare';
import { Demo as StepAwayDemo } from './StepAway';
import { Demo as WakeCheckDemo } from './WakeCheck';
import { Demo as HowlFixDemo } from './HowlFix';
import { Demo as EarTimeDemo } from './EarTime';

// 노래방: WSDS 1.63.0 명세 예제.
export default {
  platform: 'mobile',
  group: '노래방',
  order: 137,
  items: [
    {
      id: "song-stop",
      name: "노래 끄고 내보내기",
      english: "Song stop",
      description: "노래 소리에 경보를 못 듣는 방이 없게 한다.",
      behavior: ["불이나 연기를 봤다고 누르면 묻지 않고 모든 방의 소리와 화면을 함께 끄고 불을 켜게 한다.", "안 꺼진 방이 있으면 그 방부터 두드리게 한다.", "방마다 문을 열어 보고 비었는지 답하며 모두 비었음을 한 번에 누르는 단추를 두지 않는다.", "연기가 있는 문은 나가는 문에서 빼고 다른 문을 크게 보인다.", "값을 받거나 짐을 챙기게 하지 않는다.", "연기 때문에 못 가는 방은 가지 않고 그 방 번호를 119에 말하게 한다.", "밖에서 들어온 사람 수와 나온 사람 수를 맞추고 모자라도 직원이 다시 들어가지 않는다.", "소방이 들어가도 된다고 한 뒤에만 다시 여는 단추를 보인다.", "잘못 울린 것 같아도 확인하기 전에 노래를 다시 틀지 않는다.", "화면은 저절로 전화하지 않는다.", "방과 문, 전화번호는 앱이 넘긴다."],
      specs: [{ value: "소리가 안 꺼진 방이 있으면", label: "그 방부터 두드림" }, { value: "나온 사람이 모자라면", label: "다시 들어가지 않고 119에 수를 말함" }],
      a11y: ["끈 방의 수와 안 꺼진 방 번호, 두드릴 다음 방, 나갈 문을 이어 읽는다.", "불을 알리면 바로 읽는다."],
      prompt: "노래 끄고 내보내기(Song stop): 모든 방 소리 끄기, 안 꺼진 방, 방 번호, 방마다 사람 수, 두드리기, 나옴, 대답 없음, 연기 없는 문, 밖에서 세기, 119, 다시 들어가도 된다는 말. 상태는 default, ready, stopped, stuck-room, knocking, all-knocked, smoke-at-door, counting, missing, called, waiting, reopened, false-alarm, failed, offline. 소리부터 끈다.",
      source: 'mobile/SongStop.tsx',
      Demo: SongStopDemo,
    },
    {
      id: "drink-bring",
      name: "들고 온 술 돌려보내기",
      english: "Drink bring",
      description: "모르는 척하거나 다투지 않게 한다.",
      behavior: ["술을 봤으면 못 본 것으로 넘기는 단추를 두지 않는다.", "먼저 밖에 두고 오면 이어서 부를 수 있다고 말하게 한다.", "카운터나 창고에 맡아 준다고 쓰지 않으며 직원이 손님의 술을 빼앗거나 버리게 하지 않는다.", "밖에 두고 오는 동안 방 시간은 멈춘다.", "싫다고 하면 남은 시간의 값을 셈해 돌려주고 나가게 하며 벌금을 받지 않는다.", "청소년이 함께 있으면 술부터 청소년 앞에서 치우게 하고 누가 사 줬는지 캐묻지 않으며 책임자에게 알린다.", "화를 내면 혼자 이어 가지 않고 방을 나와 두 사람이 간다.", "몸을 못 가누는 사람이 있으면 Wake check로 이어 준다.", "본 것과 들은 말만 적고 손님을 나무라는 말을 쓰지 않는다.", "법의 벌을 겁주는 말로 쓰지 않는다.", "값과 남은 시간은 앱이 넘긴다."],
      specs: [{ value: "밖에 두고 왔으면", label: "멈춘 시간부터 이어 감" }, { value: "싫다고 하면", label: "남은 시간의 값을 돌려줌" }],
      a11y: ["방 번호와 지금 할 말, 남은 시간과 돌려줄 값을 이어 읽는다."],
      prompt: "들고 온 술 돌려보내기(Drink bring): 방 번호, 본 때, 술, 청소년이 있는지, 밖에 두고 오기, 돌아가기, 남은 시간, 돌려줄 값, 가게에 맡지 않음, 두 사람이 가기, 적어 두기. 상태는 default, seen, asking, took-out, came-back, refused, leaving, refunded, with-teens, too-drunk, angry, noted, failed, offline. 밖에 두고 오면 이어서 부른다고 말한다.",
      source: 'mobile/DrinkBring.tsx',
      Demo: DrinkBringDemo,
    },
    {
      id: "song-time",
      name: "방 시간 보기",
      english: "Song time",
      description: "부르던 노래가 갑자기 끊기거나 나갈 때를 놓치지 않게 한다.",
      behavior: ["남은 시간이 적은 방부터 보인다.", "낸 시간과 덤 시간은 무늬를 다르게 해 색 없이도 나뉜다.", "덤을 넣기 전에 끝나는 때를 보이고 청소년이 나갈 때나 닫는 때를 넘으면 넘지 않는 만큼만 넣고 까닭을 쓴다.", "덤을 줬다고 값을 더 받지 않는다.", "시간이 다 돼도 부르던 노래는 끝까지 틀고 새 노래만 받지 않는다.", "다만 청소년이 나갈 때는 노래가 남아도 그때까지만 쓰고 미리 알린다.", "청소년인지는 들어올 때 확인한 것만 쓰고 얼굴이나 목소리로 짐작하지 않는다.", "보호자가 함께 온 방은 앱이 넘긴 때를 쓴다.", "비웠다고 누르기 전에 다음 손님을 넣지 않는다.", "나갈 때와 닫는 때는 앱이 넘긴다."],
      specs: [{ value: "덤이 나갈 때를 넘으면", label: "넘지 않는 만큼만 넣음" }, { value: "부르던 노래가 남았으면", label: "끝까지 틀고 새 노래를 안 받음" }],
      a11y: ["방 번호와 남은 시간, 덤이 얼마인지, 넘지 않을 때를 이어 읽는다."],
      prompt: "방 시간 보기(Song time): 방 번호, 낸 시간, 덤 시간, 남은 시간, 청소년 방, 나갈 때, 닫는 때, 마지막 노래, 덤 넣기, 더 못 넣는 까닭, 나가라고 알리기, 비움. 상태는 default, many, ending, last-song, ended, extra-added, extra-cut, teen-room, teen-limit, closing, emptied, no-room, failed, offline. 부르던 노래는 끝까지 튼다.",
      source: 'mobile/SongTime.tsx',
      Demo: SongTimeDemo,
    },
    {
      id: "mic-care",
      name: "마이크 닦기",
      english: "Mic care",
      description: "앞 손님의 침이 묻은 마이크를 건네지 않게 한다.",
      behavior: ["마이크마다 따로 닦고 두 개를 한 번에 닦았다고 누르는 단추를 두지 않는다.", "끄고 건전지를 뺀 다음에만 닦는 차례를 보인다.", "소독액은 마이크에 바로 뿌리지 않고 천에 묻히게 한다.", "머리는 돌려 빼서 닦고 여벌이 있으면 마른 것으로 바꿔 끼운다.", "여벌이 없으면 다 마를 때까지 그 방에 한 개만 내준다.", "젖은 채로 끼우거나 드라이어의 뜨거운 바람으로 말리게 하지 않는다.", "다 마르지 않았거나 모르겠으면 덮개를 씌우는 단추를 열지 않는다.", "덮개만 갈고 끝내지 않는다.", "피나 토한 것이 묻었으면 장갑을 끼고 봉지에 담아 따로 둔다.", "소리가 작으면 속이 젖은 것일 수 있어 더 말린다.", "세제끼리 섞지 않는다.", "쓸 소독액은 만든 회사의 안내를 따르며 앱이 넘긴다."],
      specs: [{ value: "아직 젖었으면", label: "덮개를 씌우지 않음" }, { value: "피나 토한 것이 묻었으면", label: "봉지에 담아 따로 둠" }],
      a11y: ["마이크 번호와 지금 할 차례, 말랐는지, 남은 여벌을 이어 읽는다."],
      prompt: "마이크 닦기(Mic care): 마이크 번호, 끄기, 건전지, 머리, 손잡이, 천, 마름, 여벌 머리, 새 덮개, 소리 확인, 따로 두기, 쓴 덮개 버리기. 상태는 default, off, battery-out, head-off, wiped, drying, dry, spare-head, no-spare, covered, sound-ok, sound-weak, dirty, set-aside, failed, offline. 천에 묻혀 닦는다.",
      source: 'mobile/MicCare.tsx',
      Demo: MicCareDemo,
    },
    {
      id: "step-away",
      name: "직원 물러나기",
      english: "Step away",
      description: "참고 혼자 남아 있지 않게 한다.",
      behavior: ["무슨 일이 있었는지 묻기 전에 방을 나오는 일을 먼저 보인다.", "나올 수 없으면 112를 가장 크게 보인다.", "허락을 받아야 나올 수 있다고 쓰지 않는다.", "나온 다음에는 책임자가 이어받고 방에는 두 사람이 간다.", "겪은 직원에게 그 방에 다시 가거나 사과하라고 하지 않는다.", "그날은 그 손님을 다시 맡지 않게 한다.", "쉬는 시간은 직원이 고르고 일한 시간에서 빼지 않는다.", "영상은 지워지기 전에 남기게 한다.", "적는 것은 직원이 원할 때 자기 말로 하고 나중에 적어도 된다.", "왜 그 방에 갔는지, 왜 참지 않았는지 묻지 않는다.", "신고할지는 직원이 정하고 화면이 말리거나 떠밀지 않는다.", "적은 글은 책임자만 본다.", "술 때문이라는 말로 넘기지 않는다.", "화면은 저절로 전화하지 않는다.", "전화번호는 앱이 넘긴다."],
      specs: [{ value: "방에서 나올 수 없으면", label: "112를 가장 크게" }, { value: "나왔으면", label: "다른 두 사람이 이어받음" }],
      a11y: ["지금 할 일 하나와 이어받은 사람, 쉬는 시간을 이어 읽는다."],
      prompt: "직원 물러나기(Step away): 방 번호, 겪은 일, 나오기, 나올 수 없음, 112, 이어받는 사람, 두 사람, 쉬기, 다시 만나지 않기, 영상 남기기, 내 말로 적기, 상담 전화. 상태는 default, happened, leaving, blocked, called, out, handed-over, resting, video-kept, written, not-written, guest-left, back-to-work, failed, offline. 먼저 나오고 나중에 적는다.",
      source: 'mobile/StepAway.tsx',
      Demo: StepAwayDemo,
    },
    {
      id: "wake-check",
      name: "잠든 손님 깨우기",
      english: "Wake check",
      description: "술에 취해 숨이 막히는 사람을 자는 줄 알고 두지 않게 한다.",
      behavior: ["방에는 두 사람이 가고 문을 열어 둔다.", "불러 보고 어깨를 두드려도 깨지 않으면 자게 두라고 쓰지 않고 119를 보인다.", "깨어났어도 말이 이상하거나 계속 토하거나 몸이 차고 입술이 파라면 똑같이 119를 보인다.", "모르겠다는 답은 이상한 것으로 다룬다.", "숨을 쉬면 옆으로 눕히고 구급대가 올 때까지 곁에서 숨을 본다.", "숨이 없으면 바로 가슴을 누른다.", "커피와 음식, 찬물 샤워, 억지로 토하게 하기를 권하지 않는다.", "깨어나지 않은 사람에게 마실 것을 주지 않는다.", "멀쩡히 깨어나면 물을 주고 돌아갈 길을 물으며 운전하게 하지 않는다.", "가게를 닫을 때 방에 사람을 남기지 않는다.", "주머니와 가방을 뒤지지 않는다.", "화면은 저절로 전화하지 않는다.", "전화번호는 앱이 넘긴다."],
      specs: [{ value: "두드려도 깨지 않으면", label: "자게 두지 않고 119" }, { value: "깨어났어도 말이 이상하면", label: "똑같이 119" }],
      a11y: ["지금 할 일 하나를 크게 쓰고 바로 읽는다.", "남은 차례는 다음에 읽는다."],
      prompt: "잠든 손님 깨우기(Wake check): 방 번호, 두 사람, 문 열어 두기, 부르기, 어깨 두드리기, 대답, 숨, 토함, 차가움, 옆으로 눕히기, 119, 곁에 있기, 물, 돌아갈 길. 상태는 default, calling, tapping, awake, confused, not-waking, breathing, not-breathing, called, on-side, pressing, handed-over, going-home, waiting-ride, failed, offline. 옆으로 눕히고 곁에 있는다.",
      source: 'mobile/WakeCheck.tsx',
      Demo: WakeCheckDemo,
    },
    {
      id: "howl-fix",
      name: "삐 소리 잡기",
      english: "Howl fix",
      description: "귀가 아픈 소리를 오래 듣지 않게 한다.",
      behavior: ["삐 소리가 나면 까닭을 묻기 전에 소리 크기를 줄이게 한다.", "줄인 뒤에 마이크가 스피커를 향했는지, 머리를 손으로 감쌌는지, 안 쓰는 마이크가 켜졌는지, 메아리가 큰지를 하나씩 묻는다.", "그림에서 스피커와 마이크의 방향을 보인다.", "한 번에 하나만 고치고 바로 한 칸씩 올려 본다.", "다시 나면 그 칸보다 한 칸 낮게 두고 끝낸다.", "손님 탓으로 쓰지 않고 마이크 머리 아래를 잡으면 소리가 더 잘 난다고 쓴다.", "다 해도 나면 그 마이크를 빼고 다른 것을 준다.", "소리가 큰 채로 이것저것 만지게 하지 않는다.", "귀가 아프다는 손님이 있으면 노래를 멈추고 쉬게 한다.", "칸 수와 처음 크기는 앱이 넘긴다."],
      specs: [{ value: "삐 소리가 나면", label: "까닭을 묻기 전에 소리부터 줄임" }, { value: "올리다가 다시 나면", label: "한 칸 낮게 두고 끝냄" }],
      a11y: ["지금 소리 칸과 고칠 것 하나, 다시 나는 칸을 이어 읽는다."],
      prompt: "삐 소리 잡기(Howl fix): 소리 크기, 스피커, 마이크 방향, 마이크 머리 잡기, 안 쓰는 마이크, 메아리, 낮은 소리·높은 소리, 고친 것, 한 칸 올리기, 다시 나는 칸, 멈출 칸. 상태는 default, howling, turned-down, asking, facing-speaker, covering-head, two-mics, echo-high, fixed, raising, howls-again, settled, not-fixed, failed, offline. 소리부터 줄인다.",
      source: 'mobile/HowlFix.tsx',
      Demo: HowlFixDemo,
    },
    {
      id: "ear-time",
      name: "직원 귀 쉬기",
      english: "Ear time",
      description: "날마다 큰 소리에 귀가 나빠지지 않게 한다.",
      behavior: ["소리 크기는 재는 기계의 숫자로 적고 느낌으로 적지 않는다.", "소리가 3만큼 커지면 견딜 시간이 절반으로 준다고 보고 방마다 있은 시간을 찬 만큼으로 바꿔 더한다.", "분만 더해 보이지 않는다.", "다 차기 전에 조용한 일로 바꾸게 하고 다 차면 시끄러운 방에 보내는 단추를 없앤다.", "귀에서 소리가 나거나 먹먹하면 찬 만큼과 상관없이 그날 시끄러운 일을 멈춘다.", "다음 날에도 이어지면 이비인후과에 가게 한다.", "귀마개를 꼈다고 찬 만큼을 저절로 줄이지 않는다.", "다 차지 않았으니 귀가 괜찮다고 쓰지 않는다.", "한 사람의 일을 줄인 것을 게으름으로 보이게 하지 않고 다른 직원과 견주지 않는다.", "재는 기계가 없으면 숫자를 지어내지 않는다.", "기준 숫자는 앱이 넘긴다."],
      specs: [{ value: "소리가 3만큼 커지면", label: "견딜 시간이 절반" }, { value: "귀에서 소리가 나면", label: "찬 만큼과 상관없이 멈춤" }],
      a11y: ["직원 이름과 찬 만큼, 다음 방에 있을 수 있는 시간을 이어 읽는다."],
      prompt: "직원 귀 쉬기(Ear time): 직원, 방마다 소리 크기, 있은 시간, 하루에 견딜 만큼, 찬 만큼, 남은 시간, 귀마개, 조용한 일, 귀에서 소리가 남, 잘 안 들림, 다시 재기. 상태는 default, empty, adding, half, near-full, full, swapped, ringing, resting, no-meter, next-day, still-ringing, failed, offline. 다 차기 전에 조용한 일로 바꾼다.",
      source: 'mobile/EarTime.tsx',
      Demo: EarTimeDemo,
    },
  ],
} satisfies KitGroup;
