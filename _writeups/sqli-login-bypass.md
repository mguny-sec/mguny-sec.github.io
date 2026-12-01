---
title: "[Web] SQL Injection 로그인 우회"
date: 2026-11-27
platform: Dreamhack        # Dreamhack / HackTheBox / picoCTF ...
category: Web              # Web / Pwn / Rev / Crypto / Forensics / Misc
difficulty: Easy           # Easy / Medium / Hard
tags: [sqli]
summary: 따옴표 처리 없는 로그인 쿼리를 주석으로 우회한 예시 풀이.
---
> ※ 예시 글입니다. 실제 문제 풀이는 대회 규정상 공개 가능한 경우에만 올리세요.
{: .warning}

## 문제 분석
```sql
SELECT * FROM users WHERE id='$id' AND pw='$pw'
```

## 풀이
`id` 에 `admin'-- ` 를 넣으면 비밀번호 조건이 주석 처리된다.

## 배운 점
- Prepared Statement 를 쓰면 막을 수 있다.
