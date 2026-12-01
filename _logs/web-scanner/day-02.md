---
project: web-scanner
day: 2
title: XSS 페이로드 주입 모듈
date: 2026-05-14
hours: 4
summary: 폼 파라미터에 페이로드를 넣고 응답에 그대로 돌아오는지 확인하는 모듈을 만들었다.
tags: [xss]
---
## 한 일
```python
PAYLOADS = ['<script>alert(1)</script>', '"><img src=x onerror=alert(1)>']
def reflected(resp, payload):
    return payload in resp.text
```
> 반드시 허가받은 테스트 환경에서만 실행할 것.
{: .warning}
