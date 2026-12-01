---
project: web-scanner
day: 1
title: 크롤러 구현
date: 2026-05-10
hours: 3
summary: 같은 도메인 안의 링크와 폼을 수집하는 크롤러를 만들었다.
tags: [crawler]
---
## 한 일
- `requests` + `BeautifulSoup` 으로 링크 수집
- 이미 방문한 URL은 set 으로 관리해 중복 제거
