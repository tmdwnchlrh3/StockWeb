# 마켓레이더 — 국내 주식 브리핑

코스피·코스닥 시장 흐름, 수급, 강세 섹터와 종목별 위험을 함께 보여주는 반응형 웹앱입니다.

> 현재 화면의 주가와 분석 수치는 UI 검증용 데모 데이터입니다. 실제 투자 판단에 사용하지 마세요.

## 준비물

- Node.js 22.13 이상
- npm
- Git(소스 내려받기에 필요)

## 처음 실행하기

```bash
git clone https://github.com/tmdwnchlrh3/StockWeb.git
cd StockWeb
npm install
npm run dev
```

터미널에 표시되는 로컬 주소(기본값 `http://localhost:3000`)를 브라우저에서 엽니다.

## 이후 다시 실행하기

```bash
cd StockWeb
npm run dev
```

개발 서버를 종료하려면 터미널에서 `Ctrl+C`를 누릅니다.

## 배포용 빌드 확인

```bash
npm run build
npm run start
```

## 주요 폴더

- `app/`: React 화면과 스타일
- `public/`: 공개 이미지와 아이콘
- `docs/`: 요구사항, 시스템 설계, 데이터 연동 계획, 로드맵

실제 데이터 연결에 필요한 항목은 `docs/data-sources.md`에 정리되어 있습니다.
