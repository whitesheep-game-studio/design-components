import type { KitGroup } from '../types';
import { Demo as TireAirDemo } from './TireAir';
import { Demo as FlatFixDemo } from './FlatFix';
import { Demo as BrakeStopDemo } from './BrakeStop';
import { Demo as BoltForceDemo } from './BoltForce';
import { Demo as ChainStretchDemo } from './ChainStretch';
import { Demo as SaddleSetDemo } from './SaddleSet';
import { Demo as EbikeCheckDemo } from './EbikeCheck';
import { Demo as BikeHandbackDemo } from './BikeHandback';

// 자전거 수리점: WSDS 1.70.0 명세 예제.
export default {
  platform: 'mobile',
  group: '자전거 수리점',
  order: 144,
  items: [
    {
      id: "tire-air",
      name: "바퀴 바람 넣기",
      english: "Tire air",
      description: "바람을 너무 넣어 타이어가 벗겨지거나 모자라서 튜브가 집히는 일을 막는다.",
      behavior: ["먼저 타이어 옆에 적힌 압력을 읽었는지 묻는다.", "지워져서 못 읽으면 손으로 눌러 짐작하지 않고 타이어 만든 곳의 수를 찾거나 바꾸게 한다.", "타이어 범위와 바퀴 테의 한도를 한 줄 위에 그리고 둘 가운데 낮은 쪽을 한도로 쓴다.", "바퀴 테가 더 낮으면 그 까닭을 쓴다.", "한도를 넘으면 빼라고 크게 쓰고 다음으로 가지 않는다.", "범위에 들면 앞뒤 옆을 돌려 타이어 선이 고르게 보이는지 본다.", "불룩한 곳이 있으면 바로 바람을 빼고 다시 끼운다.", "적힌 수는 앱이 넘긴다."],
      specs: [{ value: "바퀴 테의 한도가 더 낮으면", label: "낮은 쪽을 따름" }, { value: "불룩한 곳이 있으면", label: "바람을 빼고 다시 끼움" }],
      a11y: ["지금 압력과 넣을 범위, 낮은 쪽이 무엇인지를 이어 읽는다."],
      prompt: "바퀴 바람 넣기(Tire air): 압력 줄, 타이어에 적힌 범위, 바퀴 테의 한도, 넣을 압력, 지금 압력, 넘음, 모자람, 적힌 수를 못 읽음, 타이어 앉은 자리. 상태는 default, reading-label, no-label, low, in-range, over, rim-lower, checking-seat, bulging, done, offline. 낮은 쪽 한도를 지킨다.",
      source: 'mobile/TireAir.tsx',
      Demo: TireAirDemo,
    },
    {
      id: "flat-fix",
      name: "펑크 고치기",
      english: "Flat fix",
      description: "까닭을 남겨 두어 금방 다시 펑크 나는 일을 막는다.",
      behavior: ["먼저 구멍이 어떻게 생겼는지 고르게 하고 튜브 그림의 같은 자리에 표시한다.", "바깥쪽 작은 구멍은 박힌 것, 나란한 두 줄은 바퀴 테에 집힌 것, 안쪽 구멍은 바퀴 테 안쪽의 살 끝이나 띠, 밸브 옆은 튜브가 비뚤게 들어간 것을 살피게 한다.", "밸브 옆이나 길게 찢어진 것은 때우지 않고 새 튜브로 간다.", "때울지 갈지를 말하기 전에 까닭부터 없앤다.", "타이어 안쪽은 맨손으로 훑지 않고 천으로 훑는다.", "볼 것을 다 누르기 전에는 타이어를 닫는 단추를 열지 않는다.", "못 찾으면 물에 담가 거품을 본다."],
      specs: [{ value: "밸브 옆이 찢어졌으면", label: "새 튜브로 감" }, { value: "나란한 두 줄이면", label: "바람이 모자랐는지 봄" }],
      a11y: ["구멍 모양과 까닭, 때울지 갈지를 이어 읽는다."],
      prompt: "펑크 고치기(Flat fix): 튜브 그림, 구멍 자리, 바깥쪽 구멍, 나란한 두 줄, 안쪽 구멍, 밸브 옆, 긴 찢어짐, 까닭, 타이어 안쪽, 때우기, 새 튜브. 상태는 default, finding, one-hole, two-slits, inner-side, by-valve, long-tear, cause-check, patch, new-tube, closed, offline. 까닭을 없앤 다음 닫는다.",
      source: 'mobile/FlatFix.tsx',
      Demo: FlatFixDemo,
    },
    {
      id: "brake-stop",
      name: "브레이크 보기",
      english: "Brake stop",
      description: "닳거나 기름 묻은 브레이크로 나가는 일을 막는다.",
      behavior: ["먼저 앞뒤에 브레이크가 모두 있는지 묻는다.", "없거나 떼어 달라고 하면 떼지 않고 달아 주는 길을 말한다.", "손님이 잘못했다는 말을 쓰지 않는다.", "방금 타고 왔으면 식을 때까지 만지지 않는다.", "앞과 뒤를 따로 보고 패드 두께를 바꿀 두께의 선과 함께 그린다.", "그 두께이거나 얇으면 바꾼다.", "기름이 묻었으면 두께가 남아도 닦아 쓰지 않고 바꾼다.", "손잡이가 핸들에 닿으면 고친다.", "새 패드는 처음에 덜 멈추므로 길들여야 한다고 손님에게 말한다.", "앞뒤가 다 되기 전에는 내주는 단추를 열지 않는다.", "바꿀 두께는 앱이 넘긴다."],
      specs: [{ value: "기름이 묻었으면", label: "두께가 남아도 바꿈" }, { value: "브레이크를 떼어 달라고 하면", label: "떼지 않고 까닭을 말함" }],
      a11y: ["앞인지 뒤인지와 패드 두께, 바꿀지를 이어 읽는다."],
      prompt: "브레이크 보기(Brake stop): 앞 브레이크, 뒤 브레이크, 패드 두께, 바꿀 두께, 기름, 손잡이가 닿음, 뜨거움, 브레이크 없음, 떼어 달라는 부탁, 세워 보기. 상태는 default, front, rear, pad-thin, oily, lever-touches, hot, no-brake, remove-asked, both-good, offline. 앞과 뒤를 따로 본다.",
      source: 'mobile/BrakeStop.tsx',
      Demo: BrakeStopDemo,
    },
    {
      id: "bolt-force",
      name: "볼트 힘 맞추기",
      english: "Bolt force",
      description: "세게 조여 부품이 깨지거나 헐거워 핸들이 도는 일을 막는다.",
      behavior: ["먼저 부품에 적힌 힘을 읽었는지 묻는다.", "적힌 것이 없으면 비슷한 부품의 수를 쓰지 않고 만든 곳의 설명서를 찾는다.", "공구 눈금을 적힌 힘과 같은 단위로 맞추고 둘을 한 줄에 그린다.", "눈금이 적힌 힘과 다르면 조이는 단추를 열지 않는다.", "볼트가 여럿이면 마주 보는 차례로 번호를 붙이고 두 바퀴에 나눠 조인다.", "딱 소리가 나면 멈추고 한 번 더 조이지 않는다.", "넘겨 조였거나 뚝 소리가 났으면 다시 풀어 쓰지 않고 부품을 빼서 금이 갔는지 본다.", "적힌 힘과 차례는 앱이 넘긴다."],
      specs: [{ value: "적힌 힘이 없으면", label: "만든 곳의 수를 찾음" }, { value: "넘겨 조였으면", label: "빼서 금을 봄" }],
      a11y: ["부품 이름과 적힌 힘, 조인 볼트를 이어 읽는다."],
      prompt: "볼트 힘 맞추기(Bolt force): 부품, 적힌 힘, 공구 눈금, 볼트 네 개, 번갈아 조이기, 딱 소리, 넘김, 적힌 힘을 모름, 탄소 섬유, 단위. 상태는 default, reading-part, unknown, setting-tool, wrong-set, tightening, second-round, over-tightened, done, offline. 적힌 힘에서 멈춘다.",
      source: 'mobile/BoltForce.tsx',
      Demo: BoltForceDemo,
    },
    {
      id: "chain-stretch",
      name: "체인 늘어남 보기",
      english: "Chain stretch",
      description: "늘어난 체인이 비싼 톱니까지 닳게 하는 일을 막는다.",
      behavior: ["먼저 뒤 톱니가 몇 장인지 고른다.", "단수마다 바꿀 한도가 다르므로 고르기 전에는 바꾸라고 하지 않는다.", "체인 자가 걸리는 곳을 누르면 늘어난 만큼을 한도와 한 줄에 그린다.", "한도보다 덜 늘었으면 아직 쓴다고 하고 팔지 않는다.", "한도를 넘었으면 체인을 바꾸고, 그보다 더 늘었으면 톱니도 함께 본다.", "새 체인이 헌 톱니에서 미끄러지면 톱니도 바꿔야 한다고 바꾸기 전에 말한다.", "바꿀지는 손님이 정하고 안 바꾼다고 해도 겁주지 않는다.", "한도는 앱이 넘긴다."],
      specs: [{ value: "한도보다 덜 늘었으면", label: "아직 쓴다고 함" }, { value: "더 많이 늘었으면", label: "톱니도 함께 봄" }],
      a11y: ["단수와 늘어난 만큼, 한도를 이어 읽는다."],
      prompt: "체인 늘어남 보기(Chain stretch): 체인 그림, 체인 자, 늘어난 만큼, 단수, 바꿀 한도, 아직 씀, 체인만 바꿈, 톱니도 봄, 미끄러짐, 값 묻기. 상태는 default, choosing-speeds, measuring, still-good, chain-only, cogs-too, slipping, asking, customer-waits, done, offline. 바꿀 까닭을 재서 보인다.",
      source: 'mobile/ChainStretch.tsx',
      Demo: ChainStretchDemo,
    },
    {
      id: "saddle-set",
      name: "안장 높이 맞추기",
      english: "Saddle set",
      description: "안장 기둥이 빠지거나 부러지고 발이 안 닿아 넘어지는 일을 막는다.",
      behavior: ["먼저 처음 타는지 익숙한지 묻는다.", "나이나 키로 짐작하지 않는다.", "처음 타면 앉아서 두 발바닥이 모두 닿게, 익숙하면 발끝이 닿게 맞춘다.", "높이를 바꾸면 안장과 기둥을 함께 그리고 프레임에 묻힌 길이를 쓴다.", "기둥의 한계선이 프레임 밖으로 보이면 더 올리는 단추를 끄고 더 긴 기둥이나 큰 자전거를 권한다.", "선이 지워졌으면 만든 곳의 길이를 찾는다.", "곧 클 테니 큰 자전거가 낫다고 하지 않는다.", "맞춘 다음 기둥을 잡고 돌려 도는지 본다.", "묻혀야 할 길이는 앱이 넘긴다."],
      specs: [{ value: "한계선이 보이면", label: "더 긴 기둥으로 감" }, { value: "처음 타면", label: "두 발바닥이 닿게 함" }],
      a11y: ["발이 닿는 만큼과 묻힌 길이, 한계선이 보이는지를 이어 읽는다."],
      prompt: "안장 높이 맞추기(Saddle set): 사람과 안장 그림, 처음 탐, 익숙함, 발이 닿는 만큼, 기둥, 한계선, 묻힌 길이, 더 긴 기둥, 다른 자전거, 조임. 상태는 default, choosing-rider, beginner, used-to, feet-flat, toes-only, too-low, line-shows, longer-post, tightened, offline. 한계선에서 멈춘다.",
      source: 'mobile/SaddleSet.tsx',
      Demo: SaddleSetDemo,
    },
    {
      id: "ebike-check",
      name: "전기자전거 받기",
      english: "E-bike check",
      description: "부푼 배터리를 가게 안에서 충전하다 불이 나는 일을 막는다.",
      behavior: ["먼저 배터리를 충전기에 꽂지 않고 뜨거움, 부풂이나 샘, 쉭쉭거리는 소리나 낯선 냄새를 하나씩 본다.", "하나라도 있으면 가게에 들이지 않고 끄고 탈 것과 떨어진 바깥에 두고 만든 곳에 전화하게 한다.", "연기가 나면 다른 물음을 멈추고 나가서 119에 걸게 하고 직접 끄지 않는다.", "모르겠다고 하면 있는 것으로 본다.", "속도 제한을 풀어 달라고 하면 풀지 않고 까닭을 말한다.", "표시가 없으면 받고, 맡은 동안 밤에 혼자 충전하지 않는다고 쓴다.", "표시가 없다고 배터리가 괜찮다고 쓰지 않는다.", "전화번호와 한도는 앱이 넘긴다."],
      specs: [{ value: "연기가 나면", label: "나가서 119가 먼저" }, { value: "속도 제한을 풀어 달라고 하면", label: "풀지 않고 까닭을 말함" }],
      a11y: ["배터리에서 볼 것과 본 결과를 이어 읽는다.", "연기는 바로 읽는다."],
      prompt: "전기자전거 받기(E-bike check): 배터리 그림, 뜨거움, 부풂, 냄새나 소리, 연기, 119, 충전하지 않음, 물건과 떨어뜨림, 속도 제한, 받음. 상태는 default, looking, hot-or-swollen, smoke, calling, set-apart, limiter-asked, refused, no-signs, taken-in, offline. 꽂기 전에 배터리를 본다.",
      source: 'mobile/EbikeCheck.tsx',
      Demo: EbikeCheckDemo,
    },
    {
      id: "bike-handback",
      name: "돌려주기 전 확인",
      english: "Bike handback",
      description: "고친 곳만 보고 다른 곳이 풀린 채 나가는 일을 막는다.",
      behavior: ["자전거 그림 위에서 볼 곳을 차례로 켜고 하나씩 됨이나 안 됨을 누른다.", "고친 곳만이 아니라 네 곳을 모두 본다.", "안 되는 곳이 있으면 그곳을 붉은 점선으로 그리고 작업대로 돌린다.", "다시 고치면 그곳부터 다시 본다.", "네 곳이 되면 안전모를 쓰고 가게 앞을 짧게 타 본다.", "소리가 나거나 이상하면 어디인지 몰라도 작업대로 돌린다.", "손님에게는 고친 것, 안 고치고 남은 것, 다시 올 때를 말한다.", "남은 일은 숨기지 않는다.", "보내지 못하면 본 것은 그대로 둔다.", "손님의 집 주소는 묻지 않는다."],
      specs: [{ value: "한 곳이라도 안 되면", label: "작업대로 돌림" }, { value: "안 고친 것이 남았으면", label: "돌려주기 전에 말함" }],
      a11y: ["지금 볼 곳과 됨인지 안 됨인지, 남은 곳을 이어 읽는다."],
      prompt: "돌려주기 전 확인(Bike handback): 자전거 그림, 바람, 브레이크, 체인, 바퀴 고정, 안 되는 곳, 짧게 타 보기, 남은 일, 값, 손님에게 말할 것, 돌려줌. 상태는 default, checking, one-fails, back-to-bench, all-checked, riding, odd-sound, telling, sending, failed, handed-over, offline. 네 곳을 다 보고 타 본다.",
      source: 'mobile/BikeHandback.tsx',
      Demo: BikeHandbackDemo,
    },
  ],
} satisfies KitGroup;
