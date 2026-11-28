# buddybird-landing

BuddyBird 랜딩페이지 (DotComponents 기반).

## 구성

### 페이지
- `index.html` — 루트 언어 라우터. 브라우저의 선호 언어 목록(`navigator.languages`)을 순서대로 보고 지원하는 첫 언어(`/ko/`·`/ja/`·`/ru/`·`/es/`·`/zh-tw/`·`/zh-cn/`·`/th/`·`/bn/`·`/hi/`·`/vi/`·`/en/`)로 보낸다. 중국어는 번체(`zh-TW`·`zh-HK`·`zh-MO`·`zh-Hant`)면 `/zh-tw/`, 그 밖(`zh-CN`·`zh-SG`·`zh-Hans`·지역 없는 `zh`)은 `/zh-cn/`으로 보낸다. 맞는 언어가 없으면 영어. 한 번 고른 언어는 `localStorage`의 `bb-lang`에 남는다. 새 언어를 열면 라우터의 `LANGS`와 각 페이지의 언어 메뉴에 추가한다
- `ko/`, `en/` — 실제 랜딩 본문. 각 언어 아래에 `privacy/`, `terms/`, `support/`가 있다
- `ja/` — 일본어 랜딩과 `privacy/`, `terms/`, `support/`. 개인정보 처리방침·이용약관은 한국어판을 번역한 것이다
- `ru/` — 러시아어 랜딩과 `privacy/`, `terms/`, `support/`. 구성은 `ja/`와 같다. 키릴 문자는 Nunito(Google Fonts)가 그리므로 글꼴 서브셋이 따로 없다
- `es/` — 스페인어(스페인, 앱과 같은 es-ES·tú) 랜딩과 `privacy/`, `terms/`, `support/`. 구성은 `ja/`와 같고, 글자는 Nunito가 그린다
- `zh-tw/` — 번체 중국어(대만) 랜딩과 `privacy/`, `terms/`, `support/`. 구성은 `ja/`와 같다. 페이지 `lang`은 `zh-Hant-TW`, hreflang은 홍콩·마카오까지 묶는 `zh-Hant`다
- `zh-cn/` — 간체 중국어 랜딩과 `privacy/`, `terms/`, `support/`. 번체 페이지를 바탕으로 본토 표현으로 옮겼다. 페이지 `lang`은 `zh-Hans-CN`, hreflang은 싱가포르까지 묶는 `zh-Hans`다
- `th/` — 태국어 랜딩과 `privacy/`, `terms/`, `support/`. 랜딩은 `en/`, 문서는 `ja/`의 틀을 바탕으로 했다
- `bn/` — 벵골어 랜딩과 `privacy/`, `terms/`, `support/`. `th/`의 틀을 바탕으로 했고, 방글라데시 표기(Bangla Academy 맞춤법)를 따른다
- `hi/` — 힌디어 랜딩과 `privacy/`, `terms/`, `support/`. 랜딩은 `th/`, 문서는 `ko/`의 틀을 바탕으로 했다
- `vi/` — 베트남어 랜딩과 `privacy/`, `terms/`, `support/`. `es/`의 틀을 바탕으로 했다. 베트남어 성조 부호는 Nunito(Google Fonts)가 그리므로 글꼴 서브셋이 따로 없다
- 개인정보 처리방침·이용약관은 한국어판이 원본이다. 각 언어판의 마지막 조항(언어)에 "번역본과 다르면 한국어판이 우선한다"고 적어 두었으니, 한국어판을 고치면 다른 언어판도 함께 고친다
- 언어 없는 `/privacy/`, `/terms/`, `/support/` — 파일은 없다. Worker가 없는 경로에 루트 `index.html`을 돌려주므로, 라우터가 경로를 보고 방문자 언어의 같은 문서(`/ja/privacy/` 등)로 보낸다
- `dl/` — 스토어 진입점. 아래 "스토어 링크와 QR" 참고

### 에셋
- `assets/js/` — `support.js`(DotComponents 런타임), `analytics.js`(Firebase Analytics + Clarity), `consent.js`(쿠키 동의)
- 쿠키 동의 — 페이지는 `analytics.js`를 직접 로드하지 않고 `consent.js`를 로드한다. 브라우저 시간대가 유럽(`Europe/*`, 카나리아·키프로스 등 포함)이면 동의 배너를 띄우고, 허용해야 `analytics.js`를 불러온다. 선택은 `localStorage`의 `bb-consent`에 남고 푸터의 "쿠키 설정"으로 바꿀 수 있다. 그 밖의 시간대는 바로 로드한다. 배너 일본어·중국어 문구도 글꼴 서브셋 대상이라 문구를 고치면 `subset-fonts.py`를 다시 돌린다
- `assets/images/ko/`, `assets/images/en/`, `assets/images/ja/`, `assets/images/ru/`, `assets/images/es/`, `assets/images/zh-tw/`, `assets/images/zh-cn/`, `assets/images/th/`, `assets/images/bn/`, `assets/images/hi/`, `assets/images/vi/` — 언어별 앱 스크린샷. `ja`·`ru`·`es`·`zh-tw`·`zh-cn`·`th`·`bn`·`hi`·`vi`는 로컬 mock 데이터로 찍은 화면이다. `zh-tw`·`zh-cn`·`th`·`bn`·`hi`·`vi`는 앱에 해당 언어가 아직 없어 임시 번역을 넣은 로컬 빌드로 찍었으니, 앱에 그 언어가 나오면 다시 찍는다
- `assets/icons/` — `app-icon.png`(앵무새 원본 2048), `apple-touch-icon.png`(180), `favicon.png`(48)
- `assets/og-image.png`, `og-image-en.png`, `og-image-ja.png`, `og-image-ru.png`, `og-image-es.png`, `og-image-zh-tw.png`, `og-image-zh-cn.png`, `og-image-th.png`, `og-image-bn.png`, `og-image-hi.png`, `og-image-vi.png` — 언어별 링크 공유 미리보기(Open Graph) 이미지 (1200×630)
- `assets/fonts/` — 일본어(M PLUS Rounded 1c), 번체 중국어(源泉圓體 TW), 간체 중국어(自由圆体 CN), 태국어(Mitr), 벵골어(Baloo Da 2), 힌디어(Baloo 2) 글꼴 서브셋. 페이지에 쓰인 글자만 담아 굵기당 40~100KB다(태국어·벵골어·힌디어는 문자 블록 전체를 담아 각각 13KB, 40KB, 60KB 안팎). 일본어·중국어·태국어·벵골어·힌디어 문구를 고치면 `pip install fonttools brotli py7zr` 후 `python3 scripts/subset-fonts.py`로 다시 만든다. CI가 `--check`로 빠진 글자를 잡는다
- 글꼴: 영문·숫자는 Nunito, 일본어는 M PLUS Rounded 1c, 번체 중국어는 源泉圓體 TW(GenSen Rounded 2 TW, 대만 표준 자형), 간체 중국어는 自由圆体 CN(Resource Han Rounded CN, 본토 표준 자형), 태국어는 Mitr(획 끝이 둥근 고리 없는 글꼴, 700까지라 페이지 굵기 700·800·900을 500·600·700으로 그린다), 벵골어는 Baloo Da 2(Nunito와 같은 둥근 Baloo 계열, 가변 글꼴을 600·700·800으로 고정), 힌디어는 Baloo 2(같은 Baloo 계열의 데바나가리 글꼴, 600·700·800으로 고정), 한글은 Pretendard. 글꼴 목록은 Nunito → (언어 글꼴) → Pretendard 순서이고, 브라우저는 앞 글꼴에 없는 글자만 다음 글꼴로 그린다. 새 언어는 같은 둥근 계열을 목록에 더한다
- `assets/qr/` — `/dl/`로 가는 QR 코드
- `scripts/og-card.html` — OG 이미지 생성용 소스 (헤드리스 Chrome로 렌더). 서빙 대상이 아니라 HTML 검사에서 뺀다
- `DESIGN.md` — 디자인 가이드
- `.thumbnail` — 페이지 미리보기 이미지 (WebP)

## 실행

`assets/js/`의 스크립트와 외부 폰트/CSS가 상대 경로로 로드되므로 `file://`이 아닌 HTTP로 서빙해야 합니다.

```bash
python3 -m http.server 8910
# 브라우저에서 http://localhost:8910/ 열기
```

정책·지원 페이지는 폴더형이라 `/ko/privacy/`, `/en/terms/` 처럼 접속됩니다.

## 스토어 링크와 QR

### 링크 규칙

App Store 링크에는 **지역 코드를 넣지 않는다.**

```
https://apps.apple.com/app/id6783652711
```

`/kr/`이나 `/us/`를 끼우면 그 지역 스토어로 고정되어, 다른 지역 계정 사용자는 설치할 수 없는 페이지를 보게 된다. 지역 코드를 빼면 Apple이 방문자 계정 지역의 스토어로 라우팅한다.

Google Play는 `hl` 파라미터가 페이지 언어를 정한다. 랜딩의 버튼은 `/dl`을 거치며, 최종 Google Play 주소에 `hl`을 붙이지 않아 기기 언어를 따른다.

스토어 직접 링크는 언어별 랜딩의 `<head>`에 있는 JSON-LD `downloadUrl`과 `dl/index.html`에 있다. 앱 ID가 바뀌면 두 곳을 함께 고쳐야 한다.

### `/dl/` 진입점

QR 코드는 URL 문자열 하나만 담을 수 있어 iOS·Android를 코드 자체로 가를 수 없다. 그래서 `https://buddybird.xyz/dl/` 한 곳으로 보내고, 페이지가 User-Agent를 보고 각 스토어로 넘긴다.

- iOS(iPadOS 13+ 의 Mac 위장 UA 포함) → App Store
- Android → Google Play
- 데스크톱 → 넘기지 않고 두 스토어 버튼을 보여준다

리다이렉트 스크립트는 스타일·폰트보다 먼저 실행되도록 `<head>` 맨 위에 둔다. 아래 리소스를 기다리면 그만큼 이동이 늦어진다. 버튼은 리다이렉트 성공 여부와 무관하게 항상 DOM에 있는데, 카카오톡·인스타그램 인앱 브라우저처럼 이동이 막히는 환경에서 폴백이 되기 때문이다.

`noindex`라 검색 색인과 `sitemap.xml`에 넣지 않는다.

### `/dl/` 유입 집계

채널별 게시 링크는 `https://buddybird.xyz/dl?src=<src>` 형태다. `src` 값의 기준은 marketing-pipeline의 `channel-urls.yaml`이다. 랜딩의 App Store·Google Play 버튼은 `src=landing`, 상단 시작 버튼은 `src=landig_free`를 쓴다. `landig_free`는 사용하는 식별값의 정확한 철자다.

`/dl`은 `src`를 등록 목록과 대조하지 않고 형식(`^[A-Za-z0-9_-]{1,40}$`)만 검사한다. 캠페인 URL은 `src` 하나로 정해지므로, 새 채널을 열 때 이 페이지를 다시 배포할 필요가 없고 예전에 게시한 `src`도 계속 집계된다. 40자는 App Store `ct`의 길이 상한이다. 대소문자는 채널 구분에 쓰이므로 바꾸지 않는다. 오타 등 미등록 값은 리포트 단계에서 YAML과 대조해 걸러낸다.

| `src` | 스토어 주소 | GA `src_status` |
|---|---|---|
| 없음 (`/dl/` QR) | 캠페인 없는 기본 주소 | `none` |
| 형식에 맞음 | 아래 캠페인 주소 | `valid` |
| 형식에 맞지 않음 | 캠페인 없는 기본 주소 | `invalid` |

형식에 맞는 `src`의 캠페인 주소(예: `src=landing`):

- iOS: `https://apps.apple.com/app/apple-store/id6783652711?pt=129074287&ct=landing&mt=8`
- Android: `https://play.google.com/store/apps/details?id=com.joynnovate.buddybird&referrer=utm_source%3Dlanding%26utm_medium%3Dreferral%26utm_campaign%3Dlanding`

자동 이동과 두 스토어 버튼에 같은 주소를 쓴다. 인스타그램·카카오톡 인앱 브라우저처럼 자동 이동이 막히는 환경에서는 버튼이 진입점이 되기 때문이다. `channel-urls.yaml`의 `ios_url`·`android_url`은 이 규칙으로 만든 값과 같아야 한다. Apple provider token은 제공받은 `129074287`을 사용한다.

#### GA4

`/dl`은 랜딩과 같은 속성(`G-7KBZ20F3C5`)에 두 이벤트를 보낸다.

| 이벤트 | 시점 | 매개변수 |
|---|---|---|
| `page_view` | `/dl` 진입. 모바일은 진입과 동시에 자동 이동을 시도한다 | `platform`, `src_status`, `download_source` |
| `store_click` | 스토어 버튼을 직접 누름 (데스크톱, 이동이 막힌 인앱 브라우저) | 위 항목 + `target_store`(`ios`·`android`) |

- `platform`: `ios`·`android`·`desktop`
- `download_source`: `src`가 형식에 맞을 때만 보낸다

이 매개변수를 보고서 차원으로 쓰려면 **관리 → 맞춤 정의**에서 이벤트 범위 맞춤 측정기준으로 등록해야 한다. 등록하지 않아도 실시간 보고서와 DebugView에서는 보인다. `src`가 GA 세션 소스로 자동 매핑되지는 않는다.

GA 수치는 다운로드 페이지 방문과 버튼 클릭이며 설치 완료가 아니다. 또 `_ga` 쿠키(랜딩 방문 이력)가 없으면 방문마다 새 client id를 만들므로 고유 사용자 수가 아니라 방문 수로 읽는다.

다른 페이지처럼 `analytics.js`를 붙이지 않은 이유가 있다. 모바일에서는 리다이렉트가 먼저 일어나 Firebase 모듈을 받아오는 동안 이미 페이지를 떠나므로 이벤트가 나가지 않는다. 그래서 라이브러리 없이 `navigator.sendBeacon`으로 GA4에 직접 쏜다. 큐에 넣는 즉시 리턴하고 언로드 중에도 전송이 보장되므로 이동이 늦어지지 않는다.

동의 기준은 랜딩의 `consent.js`와 같다. 유럽 등 동의가 필요한 시간대에서는 랜딩에서 쿠키를 허용한 기록(`localStorage`의 `bb-consent=granted`)이 있을 때만 보낸다. 같은 도메인이라 랜딩의 선택을 그대로 읽는다. 스토어 이동과 캠페인 주소는 동의와 무관하게 동작한다. 동의 기준을 바꾸면 `dl/index.html`의 판정도 같이 고친다.

집계에 쓰는 `/g/collect` 는 gtag.js 가 내부적으로 쓰는 엔드포인트다. API secret이 필요 없는 대신 공식 문서에 없는 경로라서, GA4에서 `/dl/` 수치가 갑자기 0이 되면 이 호출부터 확인한다.

#### 스토어 다운로드

다운로드 성과는 App Store Connect의 캠페인과 Play Console의 UTM source/campaign에서 확인한다. Apple은 링크 사용 후 24시간 이내 최초 다운로드를 귀속하며, 캠페인별 최초 다운로드 사용자가 5명 이상이어야 데이터를 표시한다.

공식 문서: [Apple 캠페인 링크](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links), [Play Console 획득 분석](https://support.google.com/googleplay/android-developer/answer/9859173).

`scripts/check-download-links.cjs`(CI)가 채널 `src`·형식 오류·`src` 없음 × 기기 4종으로 자동 이동, 버튼 주소, GA 이벤트, 동의 처리를 검사한다.

### QR 코드

| 파일 | 용도 |
|---|---|
| `assets/qr/buddybird-dl.svg` | 인쇄물 (포스터·명함·배너) |
| `assets/qr/buddybird-dl.png` | 화면·슬라이드·SNS (1024px) |

`https://buddybird.xyz/dl/`을 오류정정 레벨 H로 인코딩했다. 레벨 H는 코드의 30%가 가려져도 복원되므로 가운데에 로고를 얹어도 스캔된다.

다시 만들어야 하면:

```bash
npx qrcode -e H -t svg -o assets/qr/buddybird-dl.svg "https://buddybird.xyz/dl/"
npx qrcode -e H -t png -w 1024 -o assets/qr/buddybird-dl.png "https://buddybird.xyz/dl/"
```

**목적지 URL은 바꾸지 않는다.** 이미 인쇄해 뿌린 QR은 회수할 수 없다. 스토어 링크가 바뀌든 웹 버전이 생기든 `dl/index.html` 내용만 고치면 기존 QR이 그대로 살아 있고, 이게 자체 도메인을 거치는 이유다.

인쇄 전에는 실물 크기로 뽑아 실제 스캔 거리에서 읽히는지 확인한다. 포스터라면 QR 한 변을 스캔 거리의 1/10 정도로 잡는다(2m 거리 → 20cm). QR 둘레의 흰 여백은 잘라내지 않는다.

## 배포

`main`에 머지되면 GitHub Actions(`.github/workflows/deploy.yml`)가 서빙 대상 파일을 `worker/dist`에 복사하고 `wrangler deploy`로 Cloudflare Workers Static Assets에 배포한다. 도메인 `buddybird.xyz`, `www.buddybird.xyz`는 Worker의 Custom Domain이다.

작업 브랜치에서 `dev`로 PR을 올려 머지하고, 배포할 때 `dev` → `main` PR을 머지하면 main push로 배포가 돈다.

- 서빙 대상은 allowlist 방식이다. `deploy.yml`의 복사 목록에 있는 파일만 배포되므로, 새 서빙 경로를 만들면 목록에 함께 추가해야 한다. 빼먹으면 배포는 성공하고 그 경로만 404가 된다. 배포한 버전에 없는 파일은 서빙되지 않으므로, 사이트 소유확인 파일도 저장소에 넣고 목록에 추가한다
- 캐시: `assets/`는 브라우저에 1년 캐시(immutable)한다. 배포 직전 `scripts/stamp-assets.py`가 HTML의 `/assets/…` 참조에 내용 해시(`?v=…`)를 붙여, 파일이 바뀌면 URL도 바뀐다. 이 스크립트는 HTML을 직접 고치므로 로컬에서 돌렸다면 `git checkout -- '*.html'`로 되돌린다
- HTML 등 나머지는 브라우저가 매번 확인한다(`max-age=0`). 배포하면 새 버전의 파일이 바로 서빙되므로 캐시를 따로 비우지 않는다
- `og-image*.png`, `icons/app-icon.png`는 외부(SNS·검색)에 절대 URL로 노출돼 해시를 붙일 수 없으므로 HTML과 같은 규칙이다. `assets/` 파일을 HTML이 아닌 곳에서 절대 URL로 새로 쓰게 되면 `worker/src/site.ts`의 `isImmutable`에 함께 추가한다
- 인증은 Cloudflare API 토큰을 사용한다. 배포 job은 `main` 브랜치의 실행에서만 동작한다(`deploy.yml`의 `if: github.ref == 'refs/heads/main'`).
- 토큰, 계정 ID는 repo secrets로 주입한다(Settings → Secrets and variables → Actions → Secrets): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. 계정 정보를 코드, 로그에 남기지 않는다.
- 토큰 권한은 Workers product 범위의 `Editor`, zone `buddybird.xyz`의 `Workers Routes Write`다. Custom Domain 등록이 Worker 단위 권한을 지원하지 않아 Workers 권한은 계정의 모든 Worker에 적용된다. Worker를 처음 만드는 배포에만 Workers product 범위의 `Admin`이 필요하다.
- 요청 처리 코드는 `worker/src`, Worker 설정은 `worker/wrangler.jsonc`에 있다. `http` 요청은 `https`로, `www.` 호스트는 루트 도메인으로 301 redirect하고, `/`로 끝나거나 확장자가 없는 경로에는 `index.html`을 붙인다. 코드를 수정하면 `worker/`에서 `npm ci`, `npm test`를 실행한다.

### 버전과 릴리스

배포할 버전은 태그(`vX.Y.Z`)와 GitHub Release, `CHANGELOG.md`로 남긴다. buddybird-api와 같은 구성의 release-please다(`.github/workflows/release.yml`, 설정 `.github/release-please-config.json`).

1. 작업 PR을 `dev`에 squash 머지하면, release-please가 마지막 태그 이후 커밋을 읽어 `dev` 대상 릴리스 PR(`chore(dev): release X.Y.Z`)을 만들거나 갱신한다
2. 배포할 때 릴리스 PR을 먼저 머지한다. `dev`에 태그와 GitHub Release가 생긴다
3. 그 상태를 `dev` → `main` 배포 PR로 머지하면 운영에 나간다. 태그는 "이 버전을 배포한다"는 표시이고, 실제 배포는 main 머지 시점이다

버전은 커밋 접두어로 정해진다. `feat`는 마이너, `fix`·`perf`·`docs`는 패치다. `docs`는 처리방침·약관 개정이라 릴리스에 넣는다. `ci`·`chore`·`refactor`·`style`·`build`·`test`만 있으면 릴리스를 만들지 않는다. 그래서 버전은 "릴리스할 변경이 있는 배포"마다 생긴다. 메이저는 PR 제목에 `!`를 붙인다(`feat(landing)!: …`). squash 커밋 본문은 비우므로 본문의 `BREAKING CHANGE:`는 반영되지 않는다. 시작 버전은 2026-10-20 배포(#50) 직전의 dev 커밋(#49, `1e71692`)을 `v1.0.0`으로 잡았다(`bootstrap-sha`).

지켜야 할 규칙:

- 작업 PR 제목이 곧 CHANGELOG 항목이다. 저장소 설정에서 squash 커밋 제목은 PR 제목, 본문은 비운다(Settings → General → Pull Requests의 "Pull request title", buddybird-mobile과 같은 설정). release-please는 커밋 본문에서 빈 줄 뒤의 `feat:`·`fix:` 줄을 별도 커밋으로 읽어, 본문이 남으면 같은 변경이 두 번 들어갈 수 있다
- `dev`에는 squash 머지만 한다. release-please는 커밋을 날짜 역순으로 읽다가 직전 릴리스 커밋에서 멈추는데(googleapis/release-please#2883), merge commit으로 들어온 커밋은 원래 날짜를 가져 릴리스 커밋보다 "과거"로 읽혀 빠질 수 있다. squash 커밋은 머지 시점 날짜를 받아 이 문제가 없다. 이 때문에 release-please를 main이 아니라 dev에서 돌린다
- `dev` → `main` 배포 PR은 "Create a merge commit"으로 머지한다. squash나 rebase로 머지하면 dev와 main 이력이 갈라진다

## 보호자 후기와 공식 소식

11개 언어 페이지는 `/assets/community/index.html#<locale>`의 같은 출처 프레임을 사용한다. 콘텐츠와 드래그 동작은 `assets/community/data.js`, 번역은 `a-locales.js`, 스타일은 `style.css`에서 관리한다. 페이지 연결과 기존 버튼 스타일은 `site.js`와 `site.css`에 있다. 원문·게시물 출처는 `scripts/community-sources.json`에 보관한다.

소식은 현재 수동 갱신이다. 새 게시물을 반영할 때 원문 링크·번역 제목·이미지를 함께 교체하며, 이미지는 내용 해시가 포함된 새 파일명으로 저장한다. 자동 수집 주기와 방법은 후속 결정 사항이다. HTML의 공용 에셋과 프레임 URL은 기존 배포 스크립트가 내용 해시로 갱신한다.

`node scripts/check-community.cjs`로 경로·콘텐츠·11개 언어를 검사한다. 브라우저 동작 검사는 `scripts/check-community-browser.js`(모션 감소 설정)와 `scripts/check-community-inertia.js`(모션 감소 해제)를 프레임 문서에서 평가한다. 이 검사는 합성 포인터와 제어된 프레임 시간을 사용하므로 실제 마우스/터치 검증도 병행한다.
