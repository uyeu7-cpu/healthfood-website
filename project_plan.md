# 헬시푸드 회사 소개 웹사이트 프로젝트 계획서

## 프로젝트 개요
헬시푸드의 간단한 회사 소개서 웹사이트 개발
- 회사 소개 페이지
- 문의 메일 기능 (Gmail 연동)

## 기술 스택
- **프론트엔드**: HTML, CSS, JavaScript (바닐라 JS)
- **백엔드**: Node.js + Express (간단한 서버)
- **이메일**: Nodemailer (Gmail SMTP 연동)
- **스타일링**: 순수 CSS (유지보수 용이)

## 프로젝트 구조
```
healthyfood-website/
├── public/
│   ├── index.html          # 메인 페이지
│   ├── css/
│   │   └── style.css       # 스타일시트
│   └── js/
│       └── main.js         # 클라이언트 사이드 스크립트
├── server.js               # Express 서버
├── config.js               # Gmail 설정 (환경변수)
├── package.json
└── README.md
```

## 주요 기능
1. **회사 소개 페이지**
   - 헬시푸드 소개
   - 주요 제품/서비스
   - 연락처 정보

2. **문의 메일 기능**
   - 문의 폼 (이름, 이메일, 제목, 내용)
   - Gmail SMTP를 통한 메일 전송
   - 환경변수를 통한 Gmail 계정 정보 관리

## 개발 원칙
- 단순성: 최소한의 의존성
- 유지보수성: 명확한 코드 구조, 주석 포함
- 확장성: 향후 기능 추가 용이

## 환경 설정
- Node.js 환경 필요
- Gmail 앱 비밀번호 필요 (2단계 인증 활성화 후)

## 배포
- 정적 파일은 public 폴더에 배치
- 서버는 Express로 간단히 구성
- 환경변수로 Gmail 계정 정보 관리
