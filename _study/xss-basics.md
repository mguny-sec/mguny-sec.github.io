---
title: XSS(Cross-Site Scripting) 기초 정리
date: 2026-11-25
category: Web
tags: [xss, owasp]
summary: Reflected·Stored·DOM XSS의 차이와 기본적인 방어 방법을 정리했다.
---
> ※ 예시 글입니다.

## XSS란?
공격자가 넣은 스크립트가 **다른 사용자의 브라우저에서 실행**되는 취약점이다.

## 종류
| 종류 | 저장 위치 | 예시 |
|---|---|---|
| Reflected | 요청 파라미터 | 검색어 반사 |
| Stored | 서버 DB | 게시판 글 |
| DOM-based | 클라이언트 JS | `location.hash` 사용 |

### Reflected 예시
```html
<p>검색 결과: <?= $_GET['q'] ?></p>
```

## 방어
- 출력할 때 맥락에 맞게 **이스케이프**
- `Content-Security-Policy` 헤더 적용
- 쿠키에 `HttpOnly` 설정

> 입력 필터링만으로는 부족하다. 출력 단계 인코딩이 핵심.
{: .tip}
