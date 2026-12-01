---
title: "[리뷰] Kitsune — 오토인코더 앙상블 기반 온라인 NIDS"
paper_title: "Kitsune: An Ensemble of Autoencoders for Online Network Intrusion Detection"
authors: Y. Mirsky, T. Doitshman, Y. Elovici, A. Shabtai
venue: NDSS
year: 2018
field: Network IDS
rating: 4                 # 1~5
paper_url: "https://arxiv.org/abs/1802.09089"
code_url: "https://github.com/ymirsky/Kitsune-py"
date: 2026-11-20
tags: [ids, autoencoder, unsupervised]
summary: 라벨 없이 실시간으로 학습하는 경량 NIDS. 연구 중인 IDS의 핵심 참고 논문.
---
> ※ 예시 리뷰 양식입니다. 아래 항목 구성을 그대로 써도 좋습니다.

## 한 줄 요약
여러 개의 작은 오토인코더를 묶어 **비지도·온라인** 방식으로 네트워크 이상을 탐지한다.

## 문제 정의
- 기존 NIDS는 라벨링된 데이터와 무거운 연산이 필요하다.

## 제안 방법
1. 패킷 스트림에서 통계 특징을 점진적으로 추출
2. 특징을 묶어 작은 오토인코더 여러 개에 입력
3. 출력 오토인코더가 최종 이상 점수 산출

## 실험
- 실제 네트워크 환경에서 여러 공격 시나리오로 평가

## 강점 / 한계
| 강점 | 한계 |
|---|---|
| 라벨 불필요, 가벼움 | 학습 초기 정상 트래픽 오염에 민감 |

## 내 생각 & 연구에 적용할 점
- 우리 연구의 베이스라인으로 쓰기 좋다.
