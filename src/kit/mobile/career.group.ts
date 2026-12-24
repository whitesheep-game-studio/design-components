import type { KitGroup } from '../types';
import { Demo as JobPostDemo } from './JobPost';
import { Demo as SkillMatchDemo } from './SkillMatch';
import { Demo as ResumeBuilderDemo } from './ResumeBuilder';
import { Demo as CoverLetterDemo } from './CoverLetter';
import { Demo as JobTrackerDemo } from './JobTracker';
import { Demo as InterviewScheduleDemo } from './InterviewSchedule';
import { Demo as CandidateReviewDemo } from './CandidateReview';
import { Demo as OfferLetterDemo } from './OfferLetter';

// 채용·구직: WSDS 1.16.0 명세 예제.
export default {
  platform: 'mobile',
  group: '채용·구직',
  order: 56,
  items: [
    {
      id: "job-post",
      name: "채용 공고",
      english: "Job post",
      description: "지원할지 정하는 데 필요한 것을 한 장에서 본다.",
      behavior: ["급여, 일하는 때, 곳을 이름 바로 아래에 같은 차례로 쓴다.", "안 적힌 것은 빈칸으로 두지 않고 안 적혀 있다고 쓰고 이름 없이 물을 수 있게 한다.", "끝난 공고는 끝났다고 쓰고 지원하기를 뺀다.", "수습과 토요일처럼 싫을 수 있는 조건도 숨기지 않는다."],
      specs: [{ value: "급여", label: "이름 바로 아래" }, { value: "안 적혔다고 쓰기", label: "빠진 것" }],
      a11y: ["공고마다 제목이 있다.", "버튼 이름에 회사와 하는 일을 넣는다.", "마감은 색과 글로 함께 알린다."],
      prompt: "채용 공고(Job post): 하는 일 이름, 회사와 계약, 급여, 일하는 때, 곳, 마감, 하는 일, 저장, 지원하기, 이름 없이 급여 묻기. 상태는 open, closes-today, closed, pay-missing, saved, loading, empty, offline, error. 안 적힌 급여를 안 적혔다고 쓴다.",
      source: 'mobile/JobPost.tsx',
      Demo: JobPostDemo,
    },
    {
      id: "skill-match",
      name: "맞는 점 보기",
      english: "Skill match",
      description: "꼭 필요한 것 가운데 무엇을 해 봤는지 근거와 함께 본다.",
      behavior: ["몇 퍼센트라고 쓰지 않고 꼭 필요한 몇 가지 가운데 몇 가지라고 쓴다.", "모자라도 지원할 수 있다고 쓴다.", "맞다고 본 까닭을 내가 한 일로 쓴다.", "판단은 내가 바꿀 수 있다.", "회사에 보내지 않는다고 쓴다."],
      specs: [{ value: "가짓수", label: "맞는 정도" }, { value: "내가 한 일", label: "근거" }],
      a11y: ["묶음마다 제목이 있다.", "버튼은 지금 답과 누르면 바뀐다는 것을 읽는다.", "해 봄과 아직은 그림과 글로 함께 쓴다."],
      prompt: "맞는 점 보기(Skill match): 꼭 필요한 것 가운데 몇 가지, 해 봤어요·조금·아직, 근거, 있으면 좋은 것, 바꾸기. 상태는 all-met, partly-met, missing-must, changed, loading, empty, error. 몇 가지인지와 근거를 쓴다.",
      source: 'mobile/SkillMatch.tsx',
      Demo: SkillMatchDemo,
    },
    {
      id: "resume-builder",
      name: "이력서 쓰기",
      english: "Resume builder",
      description: "해 본 일을 하나씩 적고 새것부터 늘어놓는다.",
      behavior: ["한 번에 일 하나만 고친다.", "끝난 달이 시작한 달보다 빠르면 그 자리에서 알린다.", "지금도 다니면 끝난 달을 비운다.", "주민등록번호 같은 것이 보이면 지울 때까지 저장하지 않는다.", "지운 것은 바로 되돌린다.", "새것부터 저절로 늘어놓는다."],
      specs: [{ value: "하나씩", label: "고치는 법" }, { value: "저장 막기", label: "주민등록번호" }],
      a11y: ["고치기를 열면 첫 칸으로, 닫으면 제목으로 초점을 옮긴다.", "틀린 칸마다 까닭이 이어져 있다."],
      prompt: "이력서 쓰기(Resume builder): 해 본 일 목록, 일한 곳, 맡은 일, 시작한 달과 끝난 달, 한 일과 달라진 점, 저장, 지우기와 되돌리기, 쓰지 말 것 알림. 상태는 default, editing, missing, wrong-dates, private-found, removed, loading, empty, error. 한 일과 달라진 점을 함께 쓰게 한다.",
      source: 'mobile/ResumeBuilder.tsx',
      Demo: ResumeBuilderDemo,
    },
    {
      id: "cover-letter",
      name: "자기소개서 쓰기",
      english: "Cover letter",
      description: "물음에 맞춰 정해진 글자 안에서 글을 쓴다.",
      behavior: ["띄어쓰기를 넣어 셌는지 빼고 셌는지 글자 수 옆에 쓴다.", "넘쳐도 글을 자르지 않고 몇 자를 줄일지 쓴다.", "다른 회사 이름이 들어 있으면 알리되 막지 않는다.", "다 썼다고 누르면 비었거나 넘친 물음으로 옮긴다.", "쓰는 글은 기기에 저장한다."],
      specs: [{ value: "세는 법도 쓰기", label: "글자 수" }, { value: "알리되 안 막기", label: "다른 회사 이름" }],
      a11y: ["글자 수는 칸에 이어진 설명이고 칠 때마다 읽지 않는다.", "넘치면 칸이 잘못됐다고 알린다."],
      prompt: "자기소개서 쓰기(Cover letter): 물음 고르기, 쓰는 칸, 글자 수와 세는 법, 넘친 만큼, 다른 회사 이름 알림, 다 썼어요. 상태는 default, empty-answer, over-limit, other-company, done, loading, offline. 어떻게 셌는지 쓴다.",
      source: 'mobile/CoverLetter.tsx',
      Demo: CoverLetterDemo,
    },
    {
      id: "job-tracker",
      name: "지원한 곳 모아 보기",
      english: "Job tracker",
      description: "여러 곳에 지원하고 어디에 답해야 하는지 안다.",
      behavior: ["내가 할 일이 있는 곳, 기다리는 곳, 끝난 곳 차례로 묶는다.", "언제 알려 준다고 했는지 쓴다.", "안 된 것도 지우지 않고 맨 뒤에 둔다.", "거두기 전에 회사에 알린다는 것을 말하고 묻는다.", "거둔 것은 잠깐 되돌릴 수 있다."],
      specs: [{ value: "내 할 일", label: "맨 위" }, { value: "세 묶음", label: "나누는 법" }],
      a11y: ["묶음마다 제목이 있다.", "물음이 나오면 그대로 두기로 초점을 옮긴다.", "버튼 이름에 회사를 넣는다."],
      prompt: "지원한 곳 모아 보기(Job tracker): 내가 할 일이 있는 곳, 기다리는 곳, 끝난 곳, 다음 일과 날, 지원 거두기 확인, 되돌리기. 상태는 needs-me, waiting, offer, not-selected, withdrawn, confirming, loading, empty, offline, error. 내가 할 일이 있는 곳을 먼저 둔다.",
      source: 'mobile/JobTracker.tsx',
      Demo: JobTrackerDemo,
    },
    {
      id: "interview-schedule",
      name: "면접 때 맞추기",
      english: "Interview schedule",
      description: "회사가 준 때 가운데 되는 때를 모두 골라 보낸다.",
      behavior: ["되는 때를 두 개 넘게 고르게 해서 주고받는 일을 줄인다.", "내 일정과 겹치면 무엇과 겹치는지 쓰되 막지 않는다.", "누구와 얼마나 이야기하는지 쓴다.", "필요한 도움을 적을 수 있고 평가에 쓰지 않는다고 쓴다.", "되는 때가 없다고 답할 수 있다."],
      specs: [{ value: "두 개 넘게", label: "고를 때" }, { value: "적을 수 있음", label: "필요한 도움" }],
      a11y: ["때는 날마다 묶인 체크박스다.", "보내면 제목으로 초점을 옮긴다.", "겹침은 색과 글로 함께 알린다."],
      prompt: "면접 때 맞추기(Interview schedule): 면접 길이와 만날 사람, 날마다 때, 내 일정과 겹침, 화면이나 회사, 필요한 도움, 보내기, 되는 때가 없어요. 상태는 picking, too-few, clash, sent, none-work, loading, offline, failed, error. 되는 때를 여러 개 고르게 한다.",
      source: 'mobile/InterviewSchedule.tsx',
      Demo: InterviewScheduleDemo,
    },
    {
      id: "candidate-review",
      name: "지원자 평가",
      english: "Candidate review",
      description: "함께 본 사람들이 서로 흔들리지 않고 평가한다.",
      behavior: ["까닭을 적어야 낼 수 있다.", "내기 전에는 다른 사람의 평가를 보이지 않는다.", "점수를 더해 줄 세우지 않고 뜻이 다른 것부터 이야기하게 한다.", "이름과 사진을 가린다.", "나이나 결혼 같은 말이 보이면 지우게 한다.", "합격은 사람이 정한다고 쓴다."],
      specs: [{ value: "꼭 쓰기", label: "까닭" }, { value: "낸 뒤에", label: "남의 평가" }],
      a11y: ["평가는 라디오이고 볼 것마다 묶인다.", "빠진 곳으로 초점을 옮긴다.", "내면 제목으로 옮긴다."],
      prompt: "지원자 평가(Candidate review): 가린 이름, 볼 것과 물음, 세 단계 평가, 보고 들은 것, 일과 상관없는 내용 알림, 내기, 낸 뒤 다른 사람의 평가, 뜻이 다른 것. 상태는 default, missing-reason, private-found, submitted, disagreement, readonly, loading, offline, error. 보고 들은 것을 적게 한다.",
      source: 'mobile/CandidateReview.tsx',
      Demo: CandidateReviewDemo,
    },
    {
      id: "offer-letter",
      name: "합격 제안 받기",
      english: "Offer letter",
      description: "합격 제안의 조건을 알고 받아들이거나 물어보거나 거절한다.",
      behavior: ["받을 돈을 나누어 쓰고, 정해지지 않은 돈은 넣지 않았다고 쓴다.", "세금을 떼기 전인지 쓴다.", "받아들이기와 거절하기는 한 번 더 묻는다.", "물어봐도 제안은 그대로라고 쓴다.", "답할 날이 지나면 물어보기를 남긴다.", "받아들인 뒤에 계약서와 같은지 보라고 쓴다."],
      specs: [{ value: "나누어 쓰기", label: "받을 돈" }, { value: "한 번 더 묻기", label: "답하기 전" }],
      a11y: ["조건은 이름과 값의 목록이다.", "단계가 바뀌면 제목으로 초점을 옮긴다.", "거절은 붉은색만으로 알리지 않는다."],
      prompt: "합격 제안 받기(Offer letter): 답할 날, 한 해에 받는 돈과 나눈 것, 시작하는 날, 계약과 수습, 일하는 때와 곳, 받아들이기, 물어보기, 거절하기, 되돌리기. 상태는 reading, asking, confirming-accept, confirming-decline, accepted, declined, late, loading, offline, error. 정해진 돈과 아닌 돈을 나눈다.",
      source: 'mobile/OfferLetter.tsx',
      Demo: OfferLetterDemo,
    },
  ],
} satisfies KitGroup;
