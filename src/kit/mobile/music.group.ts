import type { KitGroup } from '../types';
import { Demo as InstrumentTunerDemo } from './InstrumentTuner';
import { Demo as MetronomeDemo } from './Metronome';
import { Demo as ChordDiagramDemo } from './ChordDiagram';
import { Demo as SongSheetDemo } from './SongSheet';
import { Demo as LyricsViewDemo } from './LyricsView';
import { Demo as SectionLoopDemo } from './SectionLoop';
import { Demo as PracticeLogDemo } from './PracticeLog';
import { Demo as PlayQueueDemo } from './PlayQueue';

// 음악·악기: WSDS 1.17.0 명세 예제.
export default {
  platform: 'mobile',
  group: '음악·악기',
  order: 60,
  items: [
    {
      id: "instrument-tuner",
      name: "조율기",
      english: "Instrument tuner",
      description: "악기 줄을 조이거나 풀어 소리를 맞춘다.",
      behavior: ["마이크는 누른 뒤에만 켜고 소리를 남기지 않는다고 먼저 쓴다.", "낮다와 높다에 그치지 않고 조이라거나 풀라고 쓴다.", "5센트 안이면 맞았다고 본다.", "맞은 줄에 표시를 남긴다.", "마이크를 못 쓰면 소리를 듣고 맞추게 한다."],
      specs: [{ value: "5센트", label: "맞았다고 보는 폭" }, { value: "누른 뒤에만", label: "마이크" }],
      a11y: ["바늘은 숨기고 할 일을 말로 알린다.", "맞음은 색과 그림, 글로 함께 쓴다.", "줄 이름에 맞았는지를 넣는다."],
      prompt: "조율기(Instrument tuner): 마이크 안내, 줄 고르기, 소리 이름, 바늘, 할 일, 맞은 줄, 마이크 끄기, 귀로 맞추기. 상태는 off, listening, low, high, in-tune, all-tuned, no-sound, mic-blocked. 할 일을 말로 쓴다.",
      source: 'mobile/InstrumentTuner.tsx',
      Demo: InstrumentTunerDemo,
    },
    {
      id: "metronome",
      name: "메트로놈",
      english: "Metronome",
      description: "소리와 눈으로 박을 따라 연습한다.",
      behavior: ["누르기 전에는 소리를 내지 않는다.", "소리를 꺼도 박을 눈으로 볼 수 있다.", "첫 박은 모양을 다르게 한다.", "빠르기는 1씩, 막대로, 손으로 쳐서 맞춘다.", "40에서 208까지 고른다."],
      specs: [{ value: "40~208", label: "1분에 치는 번" }, { value: "작은 점만", label: "눈으로 보는 박" }],
      a11y: ["박마다 읽지 않는다.", "막대는 1분에 몇 번인지 읽는다.", "1초에 세 번 넘게 큰 바탕을 번쩍이지 않고 작은 점만 바꾼다."],
      prompt: "메트로놈(Metronome): 박 표시, 빠르기, 느리게와 빠르게, 막대, 시작과 멈추기, 손으로 치기, 몇 박, 소리 내기. 상태는 stopped, running, tapping, muted, no-audio. 눈으로도 박을 보인다.",
      source: 'mobile/Metronome.tsx',
      Demo: MetronomeDemo,
    },
    {
      id: "chord-diagram",
      name: "코드 짚는 법",
      english: "Chord diagram",
      description: "기타 코드를 그림과 글로 배운다.",
      behavior: ["점 안에 손가락 번호를 쓴다.", "치지 않는 줄과 짚지 않고 치는 줄을 다른 표시로 나눈다.", "왼손잡이는 그림을 뒤집는다.", "표시의 뜻을 그림 아래에 쓴다.", "줄마다 글로도 볼 수 있다."],
      specs: [{ value: "손가락 번호", label: "점 안에" }, { value: "뒤집기", label: "왼손잡이" }],
      a11y: ["그림에 이름이 있고 짚는 곳은 글 목록으로 읽는다.", "코드와 왼손잡이는 눌림 상태로 알린다."],
      prompt: "코드 짚는 법(Chord diagram): 코드 고르기, 줄과 칸 그림, 손가락 번호, 치지 않는 줄, 왼손잡이, 글로 보기. 상태는 default, barre, left-handed, as-text, loading, error. 글로도 볼 수 있게 한다.",
      source: 'mobile/ChordDiagram.tsx',
      Demo: ChordDiagramDemo,
    },
    {
      id: "song-sheet",
      name: "노래 코드 악보",
      english: "Song sheet",
      description: "부르기 쉬운 높이로 옮겨 가사와 코드를 함께 본다.",
      behavior: ["코드는 가사 글자에 붙어 함께 줄이 바뀐다.", "높이를 옮기면 처음보다 몇 칸인지 쓴다.", "올림표와 내림표는 조에 맞춰 하나만 쓴다.", "높게 옮기면 카포 자리를 알려 준다.", "크게 보기와 가사만 보기를 둔다."],
      specs: [{ value: "글자에 붙음", label: "코드 자리" }, { value: "카포 자리", label: "높게 옮기면" }],
      a11y: ["옮긴 조를 알린다.", "코드와 가사를 차례대로 읽는다.", "크게 봐도 옆으로 밀지 않는다."],
      prompt: "노래 코드 악보(Song sheet): 노래와 조, 낮게와 높게, 처음 높이, 가사 위 코드, 카포 자리, 크게 보기, 가사만 보기. 상태는 default, transposed, large, lyrics-only, loading, offline, error. 코드와 글자를 묶는다.",
      source: 'mobile/SongSheet.tsx',
      Demo: SongSheetDemo,
    },
    {
      id: "lyrics-view",
      name: "가사 따라가기",
      english: "Lyrics view",
      description: "노래를 들으며 가사를 따라가고 줄로 옮겨 간다.",
      behavior: ["지금 줄을 크고 굵게 쓴다.", "줄을 누르면 그곳부터 듣는다.", "손으로 넘기면 따라가기를 멈추고 지금 줄로 가기를 보인다.", "때를 모르는 가사는 움직이지 않는다고 쓴다.", "가사가 없어도 노래는 들을 수 있다고 쓴다."],
      specs: [{ value: "크고 굵게", label: "지금 줄" }, { value: "멈춤", label: "손으로 넘기면" }],
      a11y: ["줄이 바뀔 때마다 읽지 않는다.", "지금 줄은 aria-current로 알린다.", "줄 이름에 언제부터인지 넣는다."],
      prompt: "가사 따라가기(Lyrics view): 지금 줄, 앞뒤 줄, 줄 눌러 가기, 지금 줄로 가기, 틀기, 노래 자리. 상태는 playing, paused, scrolled-away, plain, no-lyrics, loading, error. 손으로 넘기면 멈춘다.",
      source: 'mobile/LyricsView.tsx',
      Demo: LyricsViewDemo,
    },
    {
      id: "section-loop",
      name: "어려운 곳 되풀이",
      english: "Section loop",
      description: "어려운 곳을 느리게 되풀이하며 익힌다.",
      behavior: ["처음과 끝을 막대로 고르고 때를 글로 쓴다.", "끝이 처음보다 앞서지 못하게 막는다.", "빠르기를 바꿔도 높이는 그대로다.", "잘 되면 5%씩 빠르게 한다.", "몇 번 되풀이했는지 센다."],
      specs: [{ value: "5%씩", label: "빠르게" }, { value: "2초", label: "가장 짧은 구간" }],
      a11y: ["막대는 몇 분 몇 초인지 읽는다.", "되풀이할 때마다 읽지 않는다.", "끌지 않고 키보드로 옮긴다."],
      prompt: "어려운 곳 되풀이(Section loop): 처음과 끝, 구간 그림, 빠르기, 되풀이 시작, 몇 번 했는지, 5% 빠르게. 상태는 stopped, looping, faster, full-speed. 조금씩 빠르게 한다.",
      source: 'mobile/SectionLoop.tsx',
      Demo: SectionLoopDemo,
    },
    {
      id: "practice-log",
      name: "악기 연습 기록",
      english: "Practice log",
      description: "한 주 동안 얼마나 무엇을 연습했는지 본다.",
      behavior: ["이레 동안 더한 분을 제목에 쓴다.", "쉰 날은 쉼이라고만 쓰고 빨갛게 하지 않는다.", "이어 온 날을 잃었다고 하지 않는다.", "한 일은 한 줄만, 안 써도 된다.", "적은 것은 되돌릴 수 있다."],
      specs: [{ value: "이레", label: "더하는 때" }, { value: "쉼", label: "쉰 날" }],
      a11y: ["막대는 숨기고 날과 분을 글로 읽힌다.", "오늘은 글로 쓴다."],
      prompt: "악기 연습 기록(Practice log): 이레 동안 더한 분, 바라는 분, 날마다 막대, 오늘 시간, 한 일, 적은 것, 되돌리기. 상태는 default, goal-met, added, undone, loading, offline, error. 쉰 날을 담담하게 쓴다.",
      source: 'mobile/PracticeLog.tsx',
      Demo: PracticeLogDemo,
    },
    {
      id: "play-queue",
      name: "다음에 들을 노래",
      english: "Play queue",
      description: "다음에 나올 노래를 보고 차례를 바꾸거나 뺀다.",
      behavior: ["지금 노래와 다음 노래를 나눈다.", "위로와 아래로 버튼으로 차례를 바꾼다.", "못 듣는 노래는 지우지 않고 건너뛴다고 쓴다.", "뺀 것은 되돌릴 수 있다.", "다음 노래가 없으면 끝나고 멈춘다고 쓴다."],
      specs: [{ value: "버튼", label: "차례 바꾸기" }, { value: "건너뜀", label: "못 듣는 노래" }],
      a11y: ["버튼 이름에 노래를 넣는다.", "옮기면 몇 번째인지 말하고 같은 노래의 버튼에 초점을 둔다.", "빼면 제목으로 옮긴다."],
      prompt: "다음에 들을 노래(Play queue): 지금 듣는 노래, 다음 노래와 길이, 위로와 아래로, 빼기, 모두 빼기, 되돌리기, 못 듣는 노래. 상태는 default, moved, removed, cleared, unavailable-song, loading, offline, error. 버튼으로도 옮기게 한다.",
      source: 'mobile/PlayQueue.tsx',
      Demo: PlayQueueDemo,
    },
  ],
} satisfies KitGroup;
