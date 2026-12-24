# JustClock

🕰️ 멀리서도 한눈에 읽히는 탁상시계 PWA

**[just-clock-seven.vercel.app](https://just-clock-seven.vercel.app)**

<p>
  <img src="docs/screens/portrait.png" alt="세로 화면. 23시 58분을 두 줄로 표시" height="360">
  <img src="docs/screens/landscape.png" alt="가로 화면. 09시 41분을 한 줄로 표시" height="260">
</p>

iPhone을 세워 두고 다른 일을 하면서 시간을 보려고 만들었습니다. 시와 분만 화면에 가득 채웁니다. 광고, 설정, 로그인은 없습니다.

## 특징

- **큰 숫자:** 세로로 세우면 두 줄, 가로로 눕히면 한 줄로 바뀝니다.
- **통통 튀는 전환:** 시간이 바뀌면 바뀐 숫자가 튀어 오릅니다. "동작 줄이기"를 켜면 숫자만 바뀝니다.
- **화면 꺼짐 방지:** 충전하지 않아도 화면이 켜져 있도록 Screen Wake Lock API로 요청합니다.
- **오프라인:** 한 번 연 뒤에는 인터넷 없이도 열립니다.
- **VoiceOver:** 현재 시간을 읽어 줍니다.

![전환 순서. 숫자가 납작하게 눌린 뒤 새 숫자가 튀어 올라 제 모양으로 돌아온다](docs/screens/transition-steps.png)

## iPhone에 설치

iOS 18.4 이상을 기준으로 만들었습니다.

1. Safari로 [just-clock-seven.vercel.app](https://just-clock-seven.vercel.app)을 엽니다.
2. 공유 버튼을 누르고 **홈 화면에 추가**를 선택합니다.
3. 인터넷이 연결된 상태에서 홈 화면 아이콘으로 한 번 엽니다. 이후에는 오프라인에서도 열립니다.

### 알아둘 점

- iOS가 화면 꺼짐 방지 요청을 거절하면 자동 잠금 시간에 화면이 꺼질 수 있습니다. 이때는 iPhone 설정에서 자동 잠금을 "안 함"으로 바꾸세요.
- 가로로 보려면 세로 방향 잠금을 꺼야 합니다.
- 화면을 계속 켜 두므로 배터리를 소모합니다. 다 쓴 뒤에는 앱을 닫으세요.

## 개발

빌드 도구와 외부 의존성이 없는 정적 파일입니다.

```sh
git clone https://github.com/cukehater/just-clock.git
cd just-clock
python3 -m http.server 8000
```

`http://localhost:8000`을 엽니다. 다른 기기에서 확인하려면 HTTPS가 필요합니다. HTTP에서는 화면 꺼짐 방지와 오프라인이 동작하지 않습니다.

| 경로 | 내용 |
|---|---|
| `index.html` | 화면, 전환, 시간 갱신, 화면 꺼짐 방지 |
| `sw.js` | 오프라인 저장 |
| `manifest.webmanifest` | 홈 화면 앱 정보 |
| `assets/` | 숫자 이미지와 아이콘 |
| `docs/` | [기획서](docs/plan.md)와 [디자인 기준](docs/design.md) |
| `reference/` | 전환 예제 |

앱 파일을 고치면 `sw.js`의 `CACHE` 버전도 올려야 이미 설치한 기기에 반영됩니다.
