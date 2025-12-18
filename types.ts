export enum AppStatus {
  IDLE = 'IDLE',
  READING_PDF = 'READING_PDF',
  PROCESSING_AI = 'PROCESSING_AI',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface ProcessingError {
  message: string;
}

export type SummaryStyle = 
  | 'academic'      // 1. 학술 논문 (Core)
  | 'report'        // 2. 공식 보고서
  | 'notion'        // 3. 노션 노트
  | 'bullet'        // 4. 핵심 개조식
  | 'minimal'       // 5. 직역 (기본)
  | 'textbook'      // 6. 교과서
  | 'eli5'          // 7. 쉬운 설명 (5세)
  | 'wiki'          // 8. 위키 백과
  | 'blog'          // 9. 기술 블로그
  | 'presentation'  // 10. 발표 스크립트
  | 'news'          // 11. 뉴스 기사
  | 'manual'        // 12. 매뉴얼/지침
  | 'dashboard'     // 13. 데이터 분석
  | 'cards'         // 14. 카드 뉴스
  | 'email'         // 15. 비즈니스 메일
  | 'legal'         // 16. 법률/계약서
  | 'dev'           // 17. 개발자 (기술)
  | 'marketing'     // 18. 마케팅 카피
  | 'story'         // 19. 에세이/서사
  | 'debate';       // 20. 토론/Q&A

// Order for UI display
export const ORDERED_STYLES: SummaryStyle[] = [
  'academic', 'report', 'notion', 'bullet', 'minimal',
  'textbook', 'eli5', 'wiki', 'blog', 'presentation',
  'news', 'manual', 'dashboard', 'cards', 'email',
  'legal', 'dev', 'marketing', 'story', 'debate'
];

export const STYLE_LABELS: Record<SummaryStyle, string> = {
  academic: '1. 학술 논문',
  report: '2. 공식 보고서',
  notion: '3. 노션 노트',
  bullet: '4. 핵심 개조식',
  minimal: '5. 직역 (기본)',
  textbook: '6. 교과서/학습',
  eli5: '7. 쉬운 설명 (5세)',
  wiki: '8. 위키 백과',
  blog: '9. 기술 블로그',
  presentation: '10. 발표 스크립트',
  news: '11. 뉴스 기사',
  manual: '12. 매뉴얼/지침',
  dashboard: '13. 데이터 분석',
  cards: '14. 카드 뉴스',
  email: '15. 비즈니스 메일',
  legal: '16. 법률/계약서',
  dev: '17. 개발자 (기술)',
  marketing: '18. 마케팅 카피',
  story: '19. 에세이/서사',
  debate: '20. 토론/Q&A',
};

export const STYLE_DESCRIPTIONS: Record<SummaryStyle, string> = {
  academic: '원문의 전문성과 인용 형식을 엄격히 유지하며 학술적인 어조로 번역합니다.',
  report: '비즈니스 및 학계에서 사용하는 격식 있고 정제된 보고서 스타일입니다.',
  notion: 'Notion 스타일의 깔끔한 헤더, 콜아웃 박스, 볼드체를 사용하여 정리합니다.',
  bullet: '긴 문장을 피하고 핵심 내용 위주로 빠르게 읽을 수 있도록 개조식으로 나열합니다.',
  minimal: '군더더기 없는 직역 스타일로, 원문의 구조를 가장 단순하게 유지합니다.',
  textbook: '학습자가 이해하기 쉽도록 용어 설명을 곁들이며 친절한 교과서 어조를 사용합니다.',
  eli5: '전문 용어를 배제하고 어린아이도 이해할 수 있는 아주 쉬운 비유와 언어를 사용합니다.',
  wiki: '감정을 배제하고 사실 위주로 건조하고 객관적인 백과사전 스타일로 정리합니다.',
  blog: '친근한 "해요"체를 사용하며, 독자에게 말을 거는 듯한 기술 블로그 포스팅 형식입니다.',
  presentation: 'PPT 발표를 위해 바로 읽을 수 있는 구어체 스크립트 형식으로 변환합니다.',
  news: '육하원칙에 입각한 객관적이고 사실적인 신문 기사/보도자료 스타일입니다.',
  manual: '행동 지침 위주의 명령조와 단계별 가이드(Step-by-step) 형식을 취합니다.',
  dashboard: '수치, 통계, 데이터 위주로 내용을 재구성하여 핵심 지표를 강조합니다.',
  cards: '각 문단이나 주제를 독립적인 정보 카드로 나누어 시각적으로 분리합니다.',
  email: '팀원이나 상사에게 내용을 전달하는 정중한 비즈니스 이메일 형식입니다.',
  legal: '계약서나 법조문처럼 엄밀하고 보수적인 어휘를 사용하여 정확도를 높입니다.',
  dev: '변수명, 기술 용어, 코드를 원문 그대로 유지하며 개발 문서를 위한 스타일입니다.',
  marketing: '독자의 흥미를 유발하고 이점을 강조하는 설득력 있는 마케팅 카피 형식입니다.',
  story: '딱딱한 내용을 부드러운 수필이나 소설처럼 흐름이 있는 이야기로 재구성합니다.',
  debate: '예상 질문과 답변(Q&A) 형식을 차용하여 대화하듯이 내용을 풀어서 설명합니다.',
};

// Global declaration for external libraries loaded via CDN
declare global {
  interface Window {
    pdfjsLib: any;
    marked: any;
    DOMPurify: any;
    html2pdf: any;
  }
}