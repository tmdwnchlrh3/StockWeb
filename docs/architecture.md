# 시스템 설계

- 프런트엔드: React 기반 반응형 PWA
- API: Java Spring Boot 또는 Python FastAPI
- 분석: Python 지표 계산 및 한국 거래일 스케줄러
- 저장: PostgreSQL, 객체 저장소, Redis 캐시

데이터 흐름은 `원천 API → 수집·검증 → 정규화 → 지표 계산 → 규칙 점수 → AI 설명 → 검수·발행`이다. 원본과 AI 결과를 분리하며 생성 시각, 기준 시각, 출처, 모델·규칙 버전을 보존한다. 누락 시 이전 값을 현재 값처럼 사용하지 않는다.

핵심 엔터티: `Stock`, `MarketSnapshot`, `PriceBar`, `InvestorFlow`, `FinancialStatement`, `Disclosure`, `Briefing`, `Recommendation`, `PerformanceSnapshot`, `AuditLog`.
