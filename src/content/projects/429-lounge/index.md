---
title: "429 Lounge"
description: "Claude Code·Codex 토큰 사용량을 칩으로 바꿔 다른 회원들과 짧은 게임을 즐기는 macOS 메뉴바 앱."
date: "2026-11-20"
demoURL: ""
repoURL: "https://github.com/Jiwook00/429-lounge"
draft: false
---

## 429 Lounge

빌드나 Claude 답변을 기다리는 10~30초 동안 한 판 즐기는 macOS 메뉴바 앱입니다. 코딩하는 만큼 칩이 쌓이고, 리밋(HTTP 429)에 걸리면 리셋 전까지 쓸 수 있는 황금 칩을 받습니다. 2026년 11월 20일에 첫 버전을 배포했습니다.

### 만든 이유

AI 코딩 도구를 쓰다 보면 답변이나 빌드를 기다리는 짧은 틈이 자주 생깁니다. 그 시간에 다른 회원들과 함께 가볍게 할 수 있는 놀이를 만들고 싶었습니다.

### 주요 기능

- **토큰 → 칩** — 로컬의 Claude Code·Codex 로그에서 토큰 사용량만 읽어 1,000토큰당 1칩으로 바꿉니다. 대화 내용은 서버로 보내지 않습니다.
- **라운지** — 앱을 켜 둔 회원과 대략적인 상태(코딩 중 / 429 VIP / 쉬는 중)를 보여주고, 주간 칩 순위를 제공합니다.
- **게임** — 함께 하는 미니 룰렛·소수결·블랙잭, 혼자 하는 429 슬롯·429 드롭, 회원 모두가 같이 칠하는 32×32 픽셀 벽화.
- **서버 정산** — 게임 결과와 칩 증감은 모두 서버에서 처리합니다.
- **자동 업데이트** — Sparkle로 새 버전을 앱 안에서 설치합니다.

### 기술 스택

- **Swift 6 · SwiftUI** — MenuBarExtra 기반 macOS 14+ 앱, Swift Package로 구성
- **Supabase** — 익명 로그인, Postgres RPC(정산 로직), Realtime
- **Sparkle** — 서명된 appcast 기반 업데이트
- **GitHub Releases** — 유니버설 앱 배포
