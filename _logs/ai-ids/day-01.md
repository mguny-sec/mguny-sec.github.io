---
project: ai-ids        # _projects/ 안의 파일 이름(확장자 제외)과 같아야 합니다
day: 1
title: 데이터셋 조사와 실험 환경 세팅
date: 2026-09-02
hours: 4
summary: CICIDS2017 등 공개 데이터셋을 비교하고 GPU 실험 환경을 구성했다.
tags: [dataset, setup]
---
## 오늘의 목표
- [x] 공개 IDS 데이터셋 비교
- [x] 실험 환경 구성

## 한 일
| 데이터셋 | 연도 | 특징 |
|---|---|---|
| NSL-KDD | 2009 | 오래됨, 벤치마크 용 |
| CICIDS2017 | 2017 | 현대적 공격 포함 |

```bash
conda create -n ids python=3.11
pip install torch scapy pandas
```

## 문제 & 해결
> 데이터셋 용량이 커서 메모리가 부족했다 → 청크 단위로 읽도록 변경.
{: .warning}

## 다음 할 일
- 플로우 특징 추출 스크립트 작성
