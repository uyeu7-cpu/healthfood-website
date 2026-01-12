# 헬시푸드 회사 소개 웹사이트

헬시푸드의 간단한 회사 소개서 웹사이트입니다. Gmail 연동을 통한 문의 메일 기능을 제공합니다.

## 기능

- 회사 소개 페이지
- 제품 소개 섹션
- 문의 메일 폼 (Gmail 연동)

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example` 파일을 `.env`로 복사하고 Gmail 정보를 입력하세요:

```bash
copy .env.example .env
```

`.env` 파일을 열어서 다음 정보를 입력:

```
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password
PORT=3000
```

### 3. Gmail 앱 비밀번호 생성 방법

1. Google 계정 설정으로 이동
2. 보안 섹션에서 2단계 인증 활성화
3. 앱 비밀번호 생성
4. 생성된 16자리 비밀번호를 `.env` 파일의 `GMAIL_APP_PASSWORD`에 입력

### 4. 서버 실행

```bash
npm start
```

서버가 실행되면 브라우저에서 `http://localhost:3000`으로 접속하세요.

## 프로젝트 구조

```
healthyfood-website/
├── public/              # 정적 파일
│   ├── index.html      # 메인 페이지
│   ├── css/
│   │   └── style.css   # 스타일시트
│   └── js/
│       └── main.js     # 클라이언트 스크립트
├── server.js           # Express 서버
├── .env.example        # 환경변수 예제
├── package.json        # 프로젝트 설정
└── README.md          # 이 파일
```

## 기술 스택

- **프론트엔드**: HTML, CSS, JavaScript (바닐라 JS)
- **백엔드**: Node.js + Express
- **이메일**: Nodemailer (Gmail SMTP)

## 유지보수

- 모든 코드는 명확한 주석과 구조로 작성되어 있습니다
- 환경변수를 통한 설정 관리로 보안을 유지합니다
- 단순한 구조로 확장이 용이합니다

## 문의

프로젝트에 대한 문의사항이 있으시면 이메일로 연락주세요.
