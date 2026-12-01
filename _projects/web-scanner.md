---
title: 웹 취약점 자동 스캐너 개발
kind: project
status: 완료
start: "2026.05"
end: "2026.07"
role: 개인 프로젝트
summary: 크롤링한 입력 지점에 페이로드를 넣어 XSS·SQL Injection 의심 지점을 찾아내는 CLI 스캐너입니다.
stack: [Python, requests, BeautifulSoup, asyncio]
links:
  - { label: GitHub, url: "https://github.com/username/web-scanner" }
---
> ※ 예시 글입니다.

## 개요
허가받은 테스트 환경(DVWA, 직접 만든 실습 서버)을 대상으로 동작하는 학습용 스캐너입니다.

## 주요 기능
- 같은 도메인 안에서 링크·폼 크롤링
- 파라미터별 XSS / SQLi 페이로드 주입 후 응답 비교
- 결과를 JSON·HTML 리포트로 출력
