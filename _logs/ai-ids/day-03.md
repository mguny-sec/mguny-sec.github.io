---
project: ai-ids
day: 3
title: 오토인코더 베이스라인 학습
date: 2026-11-28
hours: 6
summary: 정상 트래픽만으로 오토인코더를 학습하고 재구성 오차로 이상 점수를 계산했다.
tags: [autoencoder, pytorch]
math: true
---
## 한 일
재구성 오차를 이상 점수로 사용했다.

$$ s(x) = \lVert x - \hat{x} \rVert_2^2 $$

점수가 임계값 $\tau$ 를 넘으면 공격으로 판단한다.

## 결과 메모
> 아직은 예시 값입니다. 실제 실험 결과로 바꾸세요.
{: .note}

## 다음 할 일
- 임계값 선택 방법 비교 (분위수 vs ROC 기반)
