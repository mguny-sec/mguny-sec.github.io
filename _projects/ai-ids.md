---
title: SDR기반 장비를 이용한 스푸핑 공격 및 방어
kind: research            # research(연구) / project(프로젝트)
status: 진행중             # 진행중 / 완료
start: "2026.11.30"
end:                      # 비우면 "현재"
role: 연구 진행 · 연구 계획
team: 학부연구생 4명 + 지도교수
summary: 무선 신호 송·수신 장비인 HackRF one 을 이용하여 정상적인 GPS 신호를 변조 후 송신하여 비정상적인 GPS 신호를 수신하게 하고 이를 방어하는 연구입니다.
stack: [Python, Linux, GNSS, GPS Engineering, RF Engineering, RF Security]
links:
  - { label: GitHub, url: "https://github.com/username/ai-ids" }
---
> ※ 예시 글입니다. 내용을 지우고 본인의 연구로 바꿔 쓰세요.

## 연구 배경
시그니처 기반 IDS는 알려진 공격에는 강하지만 **제로데이 공격**에는 취약합니다. 정상 트래픽만 학습해서 *정상에서 벗어난 흐름*을 이상으로 판단하면 이 한계를 보완할 수 있습니다.

## 목표
1. 플로우 단위 특징 추출 파이프라인 구축
2. 오토인코더 앙상블로 이상 점수 계산
3. 라즈베리파이급 장비에서 실시간 동작 확인

## 기대 효과
| 항목 | 기존 (시그니처) | 제안 방식 |
|---|---|---|
| 알려지지 않은 공격 | 탐지 어려움 | 탐지 가능 |
| 라벨 데이터 | 필요 | 불필요 |
