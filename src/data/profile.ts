export type Tone = "teal" | "amber" | "neutral";

export type TechIconKey =
  | "cloud"
  | "k8s"
  | "container"
  | "git"
  | "shield"
  | "network"
  | "server"
  | "database"
  | "cpu"
  | "activity"
  | "layers"
  | "zap"
  | "terminal";

export interface NavItem {
  href: string;
  id: string;
  label: string;
}

export interface SpecItem {
  key: string;
  value: string;
}

export interface PipelineStep {
  step: string;
  stage: string;
  detail: string;
}

export interface MarqueeItem {
  label: string;
  icon: TechIconKey;
  tone: Tone;
}

export interface PrincipleItem {
  num: string;
  title: string;
  text: string;
  icon: TechIconKey;
  tone: Tone;
}

export interface SkillTag {
  label: string;
  tone: Tone;
}

export interface SkillCard {
  title: string;
  badge: string;
  badgeTone: Tone;
  icon: TechIconKey;
  proficiency: number;
  levelLabel: string;
  tags: SkillTag[];
  text: string;
}

export interface SkillTab {
  id: string;
  label: string;
  cards: SkillCard[];
}

export type ProjectCategory =
  | "all"
  | "DevOps / K8s"
  | "AWS Cloud"
  | "Backend & Docker"
  | "Security";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  badgeLabel: string;
  badgeTone: Tone;
  repo: string;
  title: string;
  image: string;
  imageAlt: string;
  problem: string;
  action: string;
  metrics: ProjectMetric[];
  architectureFlow: string[];
  verificationPoints: string[];
  tags: SkillTag[];
}

export interface InfraNote {
  id: string;
  question: string;
  paragraphs: string[];
}

export const CONTACT = {
  email: "hyeonmu1546@gmail.com",
  githubUrl: "https://github.com/gunnyong",
  siteDomain: "gunnyong.io",
  name: "최용건",
} as const;

export const HERO_IMAGE = {
  src: "/images/hero-cloud-stage.webp",
  alt: "딥 틸과 앰버 광선으로 연결된 클라우드 인프라 코어 3D 아트워크",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { href: "#about", id: "about", label: "소개" },
  { href: "#skills", id: "skills", label: "핵심 역량" },
  { href: "#projects", id: "projects", label: "프로젝트" },
  { href: "#notes", id: "notes", label: "인프라 노트" },
  { href: "#contact", id: "contact", label: "연락처" },
];

export const MARQUEE_STACK: MarqueeItem[] = [
  { label: "AWS VPC & EC2", icon: "cloud", tone: "amber" },
  { label: "Kubernetes", icon: "k8s", tone: "teal" },
  { label: "Argo Rollouts", icon: "activity", tone: "teal" },
  { label: "Docker Compose", icon: "container", tone: "teal" },
  { label: "IAM Least Privilege", icon: "shield", tone: "amber" },
  { label: "Nginx Blue-Green", icon: "network", tone: "teal" },
  { label: "AWS Lambda", icon: "zap", tone: "amber" },
  { label: "DynamoDB SDK", icon: "database", tone: "amber" },
  { label: "GitHub Actions", icon: "git", tone: "neutral" },
  { label: "Spring Boot 4 / Java 21", icon: "cpu", tone: "neutral" },
  { label: "MySQL 8.4", icon: "database", tone: "neutral" },
  { label: "Linux & Shell Scripting", icon: "terminal", tone: "neutral" },
];

export const PROFILE_SPECS: SpecItem[] = [
  { key: "role", value: "AWS Cloud · DevOps / Infra (Junior)" },
  { key: "focus", value: "AWS · Docker · Kubernetes · CI/CD" },
  { key: "deploy", value: "Blue-Green · Ingress Canary · Argo Rollouts" },
  { key: "career", value: "3개월~1년차 · 멋쟁이사자처럼 클라우드 9기" },
  { key: "mindset", value: "Automate · Observe · Recover" },
];

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    step: "01",
    stage: "Build · Containerize",
    detail: "Multi-stage Dockerfile로 이미지 경량화 및 환경변수(.env) 분리",
  },
  {
    step: "02",
    stage: "Manifest · GitOps",
    detail: "Kubernetes Namespace · ConfigMap · Secret 최소 권한 YAML 선언",
  },
  {
    step: "03",
    stage: "Traffic · Rollout",
    detail: "Nginx Blue-Green / Ingress Canary / Argo Rollouts 점진적 트래픽 전환",
  },
  {
    step: "04",
    stage: "Verify · Rollback",
    detail: "헬스체크·응답 비율 실측 스크립트 통과 여부 확인 및 즉시 롤백",
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    num: "01",
    icon: "layers",
    tone: "teal",
    title: "애플리케이션을 이해하는 인프라",
    text: "Java 21 · Spring Boot · MySQL 8.4 기반 REST API를 직접 구현하며 익힌 트랜잭션, 잠금, 인증/CORS 흐름을 토대로 네트워크와 컨테이너 경계에서 발생하는 문제를 빠르게 좁혀갑니다.",
  },
  {
    num: "02",
    icon: "container",
    tone: "amber",
    title: "클릭이 아닌 코드와 스크립트로",
    text: "Multi-stage Dockerfile, Docker Compose, Kubernetes 매니페스트, Nginx Blue-Green 전환 및 롤백 스크립트처럼 누가 실행해도 동일한 결과가 나오는 재현 가능한 환경을 우선합니다.",
  },
  {
    num: "03",
    icon: "activity",
    tone: "teal",
    title: "검증 가능한 배포와 문서화",
    text: "Canary 트래픽 분산 비율을 스크립트로 실측하고, Secret 최소 권한 주입이나 Ingress 호스트 분리 등 설계 결정과 트러블슈팅 과정을 마크다운으로 남겨 팀의 자산으로 축적합니다.",
  },
];

export const SKILL_TABS: SkillTab[] = [
  {
    id: "cloud",
    label: "AWS & 클라우드",
    cards: [
      {
        title: "네트워크 & 컴퓨팅 기본",
        badge: "Cloud Core",
        badgeTone: "amber",
        icon: "network",
        proficiency: 78,
        levelLabel: "기본 아키텍처 설계",
        tags: [
          { label: "AWS VPC", tone: "amber" },
          { label: "Subnet / Routing", tone: "neutral" },
          { label: "Security Group", tone: "neutral" },
          { label: "EC2", tone: "neutral" },
          { label: "ALB", tone: "neutral" },
        ],
        text: "퍼블릭/프라이빗 서브넷 분리, 최소 포트 기반 보안 그룹 정책, 로드밸런서 헬스체크 흐름을 이해하고 기본적인 고가용성 아키텍처를 설계·점검할 수 있습니다.",
      },
      {
        title: "스토리지 · IAM · 서버리스",
        badge: "Hands-on",
        badgeTone: "teal",
        icon: "cloud",
        proficiency: 76,
        levelLabel: "실습·연동 검증",
        tags: [
          { label: "IAM Least Privilege", tone: "amber" },
          { label: "RDS / S3", tone: "neutral" },
          { label: "AWS Lambda", tone: "teal" },
          { label: "DynamoDB SDK", tone: "teal" },
        ],
        text: "역할 기반 최소 권한 원칙을 적용하고, Lambda 및 DynamoDB SDK 연동과 503/429 일시 장애 대비 재시도(지수 백오프) 패턴을 실습했습니다.",
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Kubernetes",
    cards: [
      {
        title: "컨테이너 & 오케스트레이션",
        badge: "Primary Focus",
        badgeTone: "teal",
        icon: "k8s",
        proficiency: 86,
        levelLabel: "핵심 실습 영역",
        tags: [
          { label: "Docker", tone: "teal" },
          { label: "Multi-stage Build", tone: "neutral" },
          { label: "Docker Compose", tone: "neutral" },
          { label: "Kubernetes", tone: "teal" },
          { label: "Minikube", tone: "neutral" },
        ],
        text: "이미지 경량화와 .env / Named Volume 영속 구성을 수행하고, Namespace, ConfigMap, Secret, Deployment, Service, Ingress 리소스를 YAML로 선언 관리합니다.",
      },
      {
        title: "무중단 배포 & 트래픽 제어",
        badge: "Verified Lab",
        badgeTone: "teal",
        icon: "activity",
        proficiency: 88,
        levelLabel: "자동화·실측 완료",
        tags: [
          { label: "Nginx Blue-Green", tone: "teal" },
          { label: "Ingress Canary", tone: "teal" },
          { label: "Argo Rollouts", tone: "teal" },
          { label: "GitHub Actions", tone: "neutral" },
        ],
        text: "Nginx 리버스 프록시 upstream 전환·롤백 스크립트부터 Nginx Ingress Canary(v2) 가중치 분산 검증, Argo Rollouts 기반 Blue-Green/Canary 자동화 매니페스트까지 직접 구성했습니다.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & Linux/OS",
    cards: [
      {
        title: "Linux · 프록시 · 스크립팅",
        badge: "Operations",
        badgeTone: "neutral",
        icon: "terminal",
        proficiency: 80,
        levelLabel: "운영 스크립트 작성",
        tags: [
          { label: "Linux CLI", tone: "neutral" },
          { label: "Nginx Reverse Proxy", tone: "teal" },
          { label: "PowerShell (.ps1)", tone: "neutral" },
          { label: "Bash (.sh)", tone: "neutral" },
        ],
        text: "컨테이너·서비스 로그 추적, 포트 및 네트워크 점검, 헬스체크 기반 배포·롤백 및 Canary 응답 비율 검증 스크립트를 작성해 반복 작업을 줄였습니다.",
      },
      {
        title: "백엔드 & 데이터베이스",
        badge: "Foundation",
        badgeTone: "neutral",
        icon: "database",
        proficiency: 84,
        levelLabel: "API·보안 구현 경험",
        tags: [
          { label: "Java 21", tone: "neutral" },
          { label: "Spring Boot", tone: "neutral" },
          { label: "MySQL 8.4", tone: "neutral" },
          { label: "Spring Security / JWT", tone: "neutral" },
          { label: "Swagger / OpenAPI", tone: "neutral" },
        ],
        text: "비관적 잠금(Pessimistic Lock), BCrypt, 세션·JWT 인증, CORS 정책, 파일 경로 조작 차단 등 실제 백엔드 서비스 보안·데이터 정합성 이슈를 해결한 경험이 있습니다.",
      },
    ],
  },
];

export const PROJECT_FILTERS: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "DevOps / K8s", label: "DevOps / K8s" },
  { value: "Backend & Docker", label: "Backend & Docker" },
  { value: "AWS Cloud", label: "AWS Cloud" },
  { value: "Security", label: "Security" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "devops-lab",
    category: "DevOps / K8s",
    badgeLabel: "DevOps / K8s",
    badgeTone: "teal",
    repo: "DevOps-Lab",
    title: "Kubernetes & Argo Rollouts 무중단 배포 자동화 랩",
    image: "/images/project-devops-lab.webp",
    imageAlt: "Blue-Green 및 Canary Kubernetes 클러스터 트래픽 전환을 형상화한 3D 아트워크",
    problem:
      "배포 시 서비스 다운타임을 없애고, 신규 버전(v2) 이상 시 즉각 롤백 가능한 표준 배포 절차를 로컬 Kubernetes 환경에서 단계별로 검증했습니다.",
    action:
      "Nginx upstream 기반 Blue-Green 자동 배포·롤백 스크립트, Minikube Nginx Ingress Canary 트래픽 분산 검증 스크립트, Argo Rollouts 기반 Blue-Green/Canary 매니페스트를 구성하고 Secret 최소 권한 주입과 전용 Ingress 호스트 분리를 적용했습니다.",
    metrics: [
      { label: "배포 전략", value: "Blue-Green / Canary" },
      { label: "보안 원칙", value: "Secret 최소 주입" },
      { label: "호스트 격리", value: "전용 Ingress 분리" },
    ],
    architectureFlow: [
      "Nginx upstream include 전환 & 헬스체크 기반 자동 롤백 스크립트",
      "Minikube Nginx Ingress Canary(v2) 가중치 분산 및 응답 비율 실측",
      "Argo Rollouts 선언적 Blue-Green / Canary 자동화 매니페스트 이관",
      "Rollout Secret 키 선택 주입 및 전용 Ingress 호스트 격리 보강",
    ],
    verificationPoints: [
      "Nginx upstream include 전환 및 헬스체크 실패 시 자동 롤백 시나리오 검증",
      "Minikube Ingress Canary(v2) 가중치 분산 비율을 반복 호출 스크립트로 실측",
      "Rollout Secret 키 최소 권한 선택 주입 및 Blue-Green / Canary 전용 Ingress 호스트 격리",
    ],
    tags: [
      { label: "Kubernetes", tone: "teal" },
      { label: "Argo Rollouts", tone: "teal" },
      { label: "Nginx Ingress", tone: "neutral" },
      { label: "PowerShell", tone: "neutral" },
    ],
  },
  {
    id: "proj-part2",
    category: "Backend & Docker",
    badgeLabel: "Backend & Docker",
    badgeTone: "neutral",
    repo: "Proj-Part2",
    title: "사내 공유 자원 예약 관리 백엔드 & 컨테이너화",
    image: "/images/project-reservation-docker.webp",
    imageAlt: "데이터베이스 볼륨과 연결된 모듈형 Docker 컨테이너 큐브 3D 아트워크",
    problem:
      "회의실·공용 장비의 이중 예약, 노쇼, 미반납 문제를 해결하기 위한 예약 관리 API와 팀 누구나 한 번에 띄울 수 있는 실행 환경이 필요했습니다.",
    action:
      "Java 21 · Spring Boot · MySQL 8.4 · JWT 기반 API에 자원 행 비관적 잠금을 적용해 동시성 이중 예약을 차단하고, Multi-stage Dockerfile 및 Docker Compose, Named Volume 영속 환경과 .env.example 가이드를 작성했습니다.",
    metrics: [
      { label: "동시성 제어", value: "비관적 행 잠금" },
      { label: "빌드 방식", value: "Multi-stage" },
      { label: "영속 저장", value: "Named Volume" },
    ],
    architectureFlow: [
      "JWT 무상태 인증 · USER/ADMIN 권한 분리 REST API 계층 설계",
      "MySQL 8.4 자원 행 Pessimistic Lock으로 이중 예약 경합 원천 차단",
      "Multi-stage Dockerfile + Docker Compose로 앱·DB 단일 명령 기동",
      ".env.example 분리 및 볼륨 초기화(down vs down -v) 운영 가이드 문서화",
    ],
    verificationPoints: [
      "자원 행 비관적 잠금으로 동시 예약 경합 시 이중 예약 차단 확인",
      "Multi-stage Dockerfile 및 Docker Compose 기동·상태 점검 절차 문서화",
      "Named Volume 초기화 주의사항(down vs down -v) 및 .env 템플릿 분리",
    ],
    tags: [
      { label: "Docker Compose", tone: "teal" },
      { label: "Spring Boot", tone: "neutral" },
      { label: "MySQL 8.4", tone: "neutral" },
      { label: "JWT", tone: "neutral" },
    ],
  },
  {
    id: "aws-cloud-lab",
    category: "AWS Cloud",
    badgeLabel: "AWS Cloud",
    badgeTone: "amber",
    repo: "AWS Cloud Lab",
    title: "AWS 클라우드 아키텍처 & 서버리스 연동 실습",
    image: "/images/project-aws-cloud.webp",
    imageAlt: "AWS VPC 서브넷 계층과 서버리스 에너지 빔 네트워크 토폴로지 3D 아트워크",
    problem:
      "퍼블릭 클라우드의 네트워크 경계와 권한 설계를 익히고, 외부 API 및 NoSQL 연동 시 발생하는 일시적 과부하(429/503)에 대응하는 패턴을 검증했습니다.",
    action:
      "VPC 서브넷 분리 및 IAM 최소 권한 정책을 학습·정리하고, AWS Lambda와 DynamoDB SDK 연동 실습과 최대 재시도 횟수 기반 대기(백오프) 처리 로직을 문서화했습니다.",
    metrics: [
      { label: "네트워크", value: "VPC 서브넷 분리" },
      { label: "권한 모델", value: "IAM 최소 권한" },
      { label: "장애 대응", value: "3회 지수 백오프" },
    ],
    architectureFlow: [
      "퍼블릭/프라이빗 서브넷 및 최소 포트 Security Group 경계 설계",
      "IAM 역할 기반 최소 권한 정책 적용으로 자격 증명 범위 축소",
      "AWS Lambda · DynamoDB SDK 비동기 요청 및 데이터 입출력 실습",
      "HTTP 503/429 응답 시 점진적 대기(1.5s → 3s → 4.5s) 재시도 처리",
    ],
    verificationPoints: [
      "VPC 퍼블릭/프라이빗 서브넷과 Security Group 최소 포트 개방 구조 정리",
      "AWS Lambda · DynamoDB SDK 연동 및 IAM 역할 기반 최소 권한 정책 확인",
      "HTTP 503/429 일시 장애 시 최대 3회 점진적 대기(1.5s → 3s → 4.5s) 재시도 패턴 구현",
    ],
    tags: [
      { label: "AWS VPC", tone: "amber" },
      { label: "IAM", tone: "amber" },
      { label: "Lambda", tone: "amber" },
      { label: "DynamoDB SDK", tone: "neutral" },
    ],
  },
  {
    id: "backend-recovery-lab",
    category: "Security",
    badgeLabel: "Security & Recovery",
    badgeTone: "neutral",
    repo: "Backend Recovery Lab",
    title: "장애 복구 시나리오 기반 보안 API 서버 구축",
    image: "/images/project-security-recovery.webp",
    imageAlt: "보안 검증 레이저와 암호화 키 코어가 적용된 API 게이트웨이 실드 3D 아트워크",
    problem:
      "기존 애플리케이션이 소실된 상황에서 설계 문서와 DB 스키마만으로 4단계에 걸쳐 인증·게시판·파일 전송 API를 복구하고 점검하는 실습을 수행했습니다.",
    action:
      "BCrypt 해싱, 세션·JWT 및 Refresh Token, CORS 정책을 구성하고, 파일 업로드 시 확장자 화이트리스트·용량 제한 및 경로 조작(../) 차단 등 보안 검증과 MockMvc 기반 401/403/200 응답 테스트를 마쳤습니다.",
    metrics: [
      { label: "복구 단계", value: "4 / 4 챕터 완료" },
      { label: "업로드 보안", value: "경로 조작 차단" },
      { label: "검증 도구", value: "MockMvc 통합" },
    ],
    architectureFlow: [
      "챕터 1: BCrypt · 세션/JWT · Refresh Token · CORS 인증 계층 복구",
      "챕터 2~3: 소유자/ADMIN 권한 제어 · 소프트 삭제 · 페이징/검색 API",
      "챕터 4: 확장자 화이트리스트 · 5MB 제한 · ../ 경로 조작 차단 파일 전송",
      "MockMvc로 401(비로그인) · 403(권한 없음) · 200(정상) 회귀 검증",
    ],
    verificationPoints: [
      "4단계 복구 체크리스트(인증 → CRUD/권한 → 페이징/댓글 → 파일/Swagger) 전체 통과",
      "업로드 확장자 화이트리스트 · 5MB 제한 · ../ 경로 조작 차단 및 바이트 무결성 확인",
      "MockMvc 통합 테스트로 비로그인(401) · 권한 없음(403) · 정상(200) 응답 검증",
    ],
    tags: [
      { label: "Spring Security", tone: "neutral" },
      { label: "CORS", tone: "neutral" },
      { label: "MockMvc", tone: "neutral" },
      { label: "OpenAPI", tone: "neutral" },
    ],
  },
];

export const INFRA_NOTES: InfraNote[] = [
  {
    id: "bg-vs-canary",
    question: "Blue-Green과 Canary 배포를 어떻게 직접 비교·검증했나요?",
    paragraphs: [
      "먼저 Nginx 리버스 프록시의 upstream include 파일을 전환하는 스크립트로 Blue-Green 배포와 헬스체크 실패 시 자동 롤백을 구현해 전환 속도와 복구 단순성을 확인했습니다.",
      "이후 Minikube Nginx Ingress의 Canary 어노테이션으로 v2 트래픽 가중치 분산을 스크립트로 반복 측정했고, 마지막으로 Argo Rollouts로 옮겨 선언적 Blue-Green과 단계별 Canary 자동화를 비교했습니다.",
    ],
  },
  {
    id: "secret-ingress",
    question: "Kubernetes에서 Secret과 Ingress를 분리 설계한 이유는 무엇인가요?",
    paragraphs: [
      "전체 Secret을 무분별하게 컨테이너 환경변수로 주입하면 민감 정보 노출 반경이 넓어지므로, Rollout에 필요한 키만 최소 권한으로 선택 주입하도록 개선했습니다.",
      "또한 Blue-Green과 Canary 라우팅 규칙이 섞이지 않도록 전용 Ingress 호스트를 분리해 테스트 트래픽의 간섭을 차단하고 검증 결과를 명확히 관찰할 수 있게 했습니다.",
    ],
  },
  {
    id: "volume-env",
    question: "컨테이너 환경에서 DB 볼륨과 환경변수(.env)를 다룰 때 주의한 점은?",
    paragraphs: [
      "MySQL 컨테이너는 Named Volume이 처음 생성될 때만 초기 계정·비밀번호·DB 설정이 반영됩니다. 이후 .env만 바꿔도 볼륨 내부 계정은 갱신되지 않기 때문에 docker compose down과 down -v의 차이를 명시해 실수로 데이터를 초기화하지 않도록 문서화했습니다.",
      "비밀값은 저장소에 커밋하지 않고 .env.example 템플릿으로 분리했으며, 앱 컨테이너가 내부 DNS 주소로 DB에 접근하도록 구성해 로컬 환경과 실행 설정 충돌을 막았습니다.",
    ],
  },
  {
    id: "next-roadmap",
    question: "3개월~1년차 주니어로서 앞으로 확장할 클라우드·DevOps 역량은?",
    paragraphs: [
      "현재 로컬 Kubernetes와 AWS 개별 실습으로 다진 기초를 실제 운영 수준으로 확장하기 위해 Terraform(IaC) 기반 네트워크·EKS 프로비저닝, GitHub Actions 기반 빌드·보안 스캔·GitOps 파이프라인, Prometheus / Grafana 지표 기반 자동 롤백까지 단계적으로 연결할 계획입니다.",
    ],
  },
];

export function tagClass(tone: Tone): string {
  if (tone === "teal") return "z-tag ui-tag-teal";
  if (tone === "amber") return "z-tag ui-tag-amber";
  return "z-tag ui-tag-neutral";
}
