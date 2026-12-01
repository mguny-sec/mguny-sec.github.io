---
project: ai-ids
day: 2
title: 플로우 단위 특징 추출 파이프라인
date: 2026-09-05
hours: 5
summary: pcap에서 5-tuple 기준 플로우를 만들고 통계 특징을 뽑았다.
tags: [feature, scapy]
---
## 오늘의 목표
- 5-tuple 기준 플로우 묶기와 통계 특징 계산

## 한 일
```python
from collections import defaultdict
flows = defaultdict(list)
for pkt in packets:
    key = (pkt.src, pkt.dst, pkt.sport, pkt.dport, pkt.proto)
    flows[key].append(len(pkt))
```

> 패킷 크기 평균·분산, 도착 간격 등이 좋은 특징이 될 것 같다.
{: .tip}

## 다음 할 일
- 오토인코더 베이스라인 학습
