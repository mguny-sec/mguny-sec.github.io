---
title: 스택 버퍼 오버플로우와 보호 기법
date: 2026-11-18
category: System
tags: [pwnable, bof, mitigation]
summary: 스택 프레임 구조와 BOF 원리, 그리고 Canary·NX·ASLR·PIE 보호 기법을 정리했다.
---
> ※ 예시 글입니다.

## 스택 프레임
함수가 호출되면 지역 변수, SFP, 반환 주소(RET)가 스택에 쌓인다.

```c
void vuln() {
    char buf[16];
    gets(buf);   // 길이 검사 없음 → 오버플로우
}
```

## 보호 기법
| 기법 | 막는 것 |
|---|---|
| Stack Canary | 반환 주소 덮어쓰기 감지 |
| NX | 스택에서 코드 실행 |
| ASLR / PIE | 주소 예측 |

```bash
checksec --file=./vuln
```
