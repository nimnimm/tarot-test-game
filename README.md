# 타로카드 선택형 테스트 게임

타로 운세 테스트처럼 보이지만, 비밀 코드 `HELP` 입력을 통해 레트로 고객센터 상담 페이지로 진입하는 인터랙티브 테스트 게임입니다.

## 기술 스택

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Deploy:** Vercel (GitHub main 브랜치 자동 배포)

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

## 플레이 가이드

1. 타로카드 4장을 선택합니다 (어떤 카드를 선택해도 결과는 동일).
2. 결과 카드 아래 비밀 코드 입력란에 `HELP`를 입력하면 상담 페이지로 이동합니다.
3. 상담 채팅에서 `안녕` → 임의 입력 → `01000002614` 순서로 진행합니다.
4. 합격 후 상담사 리스트에 **남나린**이 추가되고, 메일함 로그인이 가능해집니다.
5. 메일 로그인: `bbd@nextbridge.test`

## 프로젝트 구조

```
app/
  page.tsx                 # 타로 랜딩페이지
  support/page.tsx         # 고객센터 (채팅 / 상담사 리스트)
  support/mail/page.tsx    # 메일 로그인

components/
  tarot/                   # 타로카드 선택 UI
  support/                 # 레트로 고객센터 UI
  common/                  # 공통 Popup, Button

lib/
  constants.ts             # 상수 및 고정 데이터
  storage.ts               # localStorage 헬퍼
```

## Vercel 배포

1. GitHub 저장소에 push
2. [Vercel](https://vercel.com)에서 Import
3. Framework Preset: **Next.js** (자동 감지)
4. Deploy

## 로컬 상태 (localStorage)

| Key | 설명 |
|-----|------|
| `hasPassedSupportFlow` | 상담 번호 입력 완료 여부 |
| `adClickStats` | 광고 클릭 통계 |

## 라이선스

Private — 테스트/이벤트용 프로젝트
