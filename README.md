# 나의 성격 탐험기 v1.3

24개 A/B 문항과 16명의 짱구 등장인물을 연결한 비공식 교육·직업상담용 도구입니다. 문항 v1.1은 떡잎마을에서 벌어질 법한 가상의 일상 상황으로 개편했습니다. 기존 검사 기록은 유지되지만 구 문항과 신 문항의 직접 비교 및 구 문항 임시 응답 이어하기는 지원하지 않습니다.

## 1. 지금 실행하기

ZIP을 압축 해제한 뒤 index.html을 브라우저에서 엽니다. 파일 직접 실행 모드에서는 메뉴가 index.html의 해시 경로로 이동하여 브라우저 저장소가 파일마다 나뉘는 문제를 방지합니다. 일부 브라우저는 file:// 저장 자체를 차단할 수 있으므로 아래 로컬 서버 또는 GitHub Pages 실행을 권장합니다.

Node.js 설치 환경에서는 이 폴더에서 다음 명령으로 로컬 테스트할 수 있습니다.

    node serve.cjs

그 후 http://127.0.0.1:8080/ 접속. Ctrl+C로 서버 종료.

## 2. GitHub Pages 배포

1. GitHub에서 새 저장소를 만들고 압축을 푼 프로젝트의 **내용 전체**(index.html이 최상위에 위치)를 업로드합니다. .nojekyll도 포함하세요.
2. gh-pages 브랜치에 파일을 커밋하거나 main 브랜치를 게시 브랜치로 사용합니다.
3. Settings > Pages > Build and deployment > Deploy from a branch에서 gh-pages / (root) 또는 main / (root)를 선택합니다.
4. 제공된 Pages URL에 접속하여 검사 및 기록 저장을 확인합니다.
5. GitHub Pages는 공개 웹사이트입니다. 개인 검사 기록, 비밀 키, 브라우저 저장소 내보내기 파일을 저장소에 올리지 마세요.
6. Node 서버 파일은 로컬 검사용이며 GitHub Pages에서 실행되지 않습니다.

## 3. Supabase 연결 (초기 비활성화)

1. 새 Supabase 프로젝트를 생성하고 SQL Editor에서 sql/schema.sql 실행.
2. Authentication에서 Anonymous Sign-ins 활성화. 운영 공개 전에 CAPTCHA, 요금/레이트 제한, 개인정보 처리 및 보관·삭제 정책 검토.
3. Project URL과 Publishable key (기존 anon key도 가능)를 js/supabase-config.js에 기입하고 ENABLED를 true로 변경합니다. secret 및 service_role key 절대 금지.
4. HTTPS 또는 localhost에서 결과 페이지의 **동의 후 클라우드 저장** 버튼을 눌러 확인합니다.
5. Table Editor에서 explorer_attempts에 행이 생기는지 확인하고 다른 익명 세션에서 자기 소유가 아닌 행에 접근할 수 없는지 테스트합니다.

클라우드 연동은 선택한 결과를 수동으로 업로드하는 단계이며 자동 동기화/클라우드 이력 조회/운영자 통계/계정 간 통합/클라우드 삭제 UI는 아직 구현하지 않았습니다. 익명 인증은 브라우저 데이터 삭제나 로그아웃 후 같은 사용자로 돌아오기 어렵습니다. 교육기관 실서비스 운영 전 정식 로그인 및 상담자 권한 체계를 별도로 설계하세요. 실제 프로젝트 연결·SQL 실행은 하지 않았습니다.

## 4. 수정 위치

- index.html, sub/*.html: 각 페이지 셸
- css/style.css: 주색, 글꼴, 레이아웃. responsive.css 및 print.css: 모바일·인쇄
- js/questions.js: 문항, 선택지와 각 응답의 채점 키
- js/characters.js: 매칭 16명, 강점·보완점·직무·학습·상담 질문
- js/scoring.js: 각 축 6문항 및 동점 처리
- js/storage.js: 로컬 기록/임시 응답
- js/main.js: UI 및 이벤트, 메뉴/참고문헌
- js/supabase-config.js, supabase-sync.js: 연동 설정·수동 전송
- img/characters: 공식 포털 캐릭터 16종 및 출처. 메인 배너·검사 결과·유형 탐색에 표시
- sql/schema.sql: RLS 적용 데이터베이스 구조
- tests/scoring.test.cjs: 채점·구성 자동 테스트 (node tests/scoring.test.cjs)

## 5. 데이터·검사 유의사항

동일 이름/닉네임 및 소속이 동일 교육생으로 취급됩니다. 동명이인은 구별되는 닉네임 사용 권장. 검사 날짜는 사용자가 수정할 수 있으며 회차는 실제 저장 시각을 기준으로 정렬됩니다. 파일 경로·도메인·브라우저가 바뀌면 이전 기록을 공유할 수 없습니다. LocalStorage는 암호화·사용자 인증이 없으며 공용 기기에서는 기록 삭제가 필요합니다. 결과 인쇄/PDF는 브라우저의 'PDF로 저장' 기능을 사용합니다. 나눔고딕은 웹폰트를 로드하고 연결 실패 시 시스템에 설치된 나눔고딕이나 대체 글꼴을 사용합니다.

공식 MBTI의 네 선호 지표를 참고했으나 문항 자체는 검증되지 않은 교육용 창작 문항이며, 능력·적성·선발 평가에 사용하지 않습니다. 3:3 동점은 자기선택을 받되 원 점수를 유지합니다. 캐릭터 연결은 공식 성격 설정이 아닙니다. 공식 포털 캐릭터 소개 이미지 16종을 포함합니다. 비상업적 용도더라도 공개 배포 권한이 자동으로 부여되는 것은 아닙니다. GitHub Pages 게시 전 이용 조건과 필요한 허락을 확인하세요. 개인 로컬 실습용으로 사용하세요. 참고문헌은 사이트 메뉴에서 확인할 수 있습니다.

