# chatgot · 세계시민과 지리

**접속:** https://cndgusrla-cell.github.io/chatgot-classroom/

**제출 서버 / 직접 접속:** https://chatgot-classroom-2026.rubycroft16.chatgpt.site

GitHub Pages와 제출 서버 배포 완료. 실제 서버에서 로그인·필수 입력·분반 권한·CORS 검증을 통과했습니다. 학생 명단 100명은 비공개 서버에 반영했으며 원본 학습지 PDF도 두 교사 교실에 등록되어 있습니다.

학습지 답변과 직접 촬영한 사진을 수합하고, 선택한 학생의 누적 활동을 PDF로 정리하는 한국어 웹 앱입니다.

| 교사 | 수업 분반 |
| --- | --- |
| 김충현 | 1·2분반 |
| 조민성 | 4·8분반 |

수업 분반과 학생의 원적 반은 별개입니다. 학번은 학년 1자리 + 원적 반 2자리 + 번호 2자리입니다. 학생은 학번·이름으로 접속하며 접속코드를 요구하지 않습니다. 학번·이름만으로는 타인을 가장한 접속까지 방지할 수 없습니다.

## 주요 기능

- 학습지 기반 26개 활동, 같은 차시의 복수 활동 구분
- 자동 임시 저장, 필수 답변·사진의 서버 검증, 사진 회전·제외, 제출 확인
- 제출 버전과 당시 문항 원문 보존, 오래된 창의 덮어쓰기 차단
- 교사별 분반 접근 제한, 학생별 누적 보기, 피드백·비공개 관찰 메모
- 활동 공개·기한·문항 설정, CSV 명부 미리보기·가져오기
- 학생별 묶음 PDF, 개별 PDF ZIP, TXT·CSV, 인쇄 미리보기
- PDF에 한글 글꼴과 ToUnicode를 포함해 답변을 선택·복사 가능
- 담당 교실 백업·사진 복원, 원본 학습지 PDF 등록

8·9차시는 원본 답변 칸이 없고 21차시는 지시문과 표에 차이가 있어 초기 비공개입니다. 교사가 활동 설정에서 확인한 뒤 공개할 수 있습니다. 23·24차시의 복수 활동은 서로 다른 ID로 관리합니다. PDF는 학생별로 묶은 뒤 차시 숫자순으로 정렬합니다.

## 개인정보와 초기 설정

실제 학생 명단, 사진, 운영 DB, 초기 비밀번호, 토큰을 Git에 넣지 않습니다. 테스트 학생은 가상의 데이터입니다. 운영 명부는 비공개 서버 변수 `SETUP_JSON` 또는 `SETUP_PART_01`부터 `SETUP_PART_20`에 JSON 문자열을 나누어 설정합니다.

```json
{"teachers":[{"id":"kim","name":"김충현","salt":"RANDOM_SALT","passwordHash":"PBKDF2_SHA256_HASH"}],"students":[{"id":"STABLE_ID","studentNumber":"20101","displayName":"가상학생","aliases":[],"courseClass":1,"grade":2,"homeroom":1,"number":1}]}
```

교사 계정 ID는 `kim`, `cho`입니다. 서버에 초기 비밀번호 해시를 설정하고 최초 로그인 때 각자 10자 이상으로 변경합니다. 외부 AI에 학생 자료를 자동 전송하지 않습니다.

## 실행·검증

Node.js 24 이상을 사용합니다. npm 의존성 설치가 필요하지 않습니다.

```sh
node scripts/fetch-font.mjs
node scripts/build.mjs
node --test tests/app.test.mjs
```

`fetch-font.mjs`는 공식 Google Fonts 저장소에서 Noto Sans KR 및 OFL을 받아 준비합니다. 이후 실행·PDF 출력에는 글꼴 CDN이 필요하지 않습니다. Windows에 Noto Sans KR가 설치되어 있으면 `node scripts/prepare-font.mjs`도 사용할 수 있습니다.

로컬 실행은 `CHATGOT_SEED_FILE`에 저장소 밖 비공개 설정 파일 경로를 지정하고 `node scripts/dev.mjs`를 실행합니다. 기본 파일 경로는 `../work/private_setup.json`입니다. `.local`의 DB와 사진은 Git에서 제외합니다.

## GitHub Pages와 제출 서버

`.github/workflows/pages.yml`은 main 브랜치 변경 시 화면을 GitHub Pages로 배포합니다. Pages에는 학생 자료를 저장하지 않습니다. 실제 제출 서버가 별도로 실행되어야 합니다.

저장소 변수 `CHATGOT_API_ORIGIN`에 서버의 HTTPS origin을 지정하고 서버의 `PUBLIC_ORIGINS`에 GitHub Pages origin을 허용합니다. 미설정 시 제작 중 등록한 Site origin을 사용하나, **배포 성공 확인 전에는 운영 주소가 아닙니다.**

Cloudflare Worker/Sites에서는 기존 `.openai/hosting.json`의 `project_id`를 유지하고 `DB`·`BUCKET`을 연결합니다. 빌드는 `dist/server/index.js`와 `dist/.openai/drizzle` 마이그레이션을 생성합니다. seed 데이터는 마이그레이션에 포함하지 않습니다.

Docker/Railway 등 Node 호스트에서는 `Dockerfile`로 빌드하고 `node scripts/start.mjs`로 실행합니다. `/data`에 **영속 볼륨**을 연결해야 DB·사진이 재배포 후 유지됩니다. 단일 인스턴스로 운영하고 비공개 초기 설정 변수를 지정합니다. 호스팅 요금은 선택 서비스와 사용량을 확인해야 합니다.

## 검증 범위와 제한

- API·DB 통합 테스트: 로그인·별칭, 필수 답변/사진, 사진 소유권, 교사별 분반, 원문 스냅샷, 버전 충돌, 한글 PDF 구조
- PDF를 실제 생성해 렌더링·텍스트 추출 확인
- 실행 환경에서 브라우저 실행과 로컬 접속이 차단되어 실제 기기 화면·터치 검증은 미완료
- 원본 PDF 등록 및 실제 페이지 이미지 대조 완료. 담당 교실 학생은 로그인 후 학습지를 확대해 볼 수 있음
- 추가 명부 가져오기는 CSV 지원. 초기 제공 PDF 명부 100명은 별도 검증한 비공개 seed로 반영
- HEIC는 읽을 수 있는 브라우저에서 JPEG로 변환. 미지원 기기는 JPEG 변환·재촬영 안내
- 가명 출력은 머리말의 이름·학번을 대체하며 사진·본문의 개인정보는 자동 제거하지 않음
- 큰 PDF·ZIP은 사진 수와 교사 PC 메모리에 따라 범위를 나누어 출력할 수 있음

이 문서는 배포 완료를 의미하지 않습니다. 저장소 업로드·운영 URL은 실제 성공 응답으로 확인해야 합니다.
