# 보안 프로젝트 포트폴리오

[웹사이트 보기](https://choiminnngi.github.io/Project/)

APG와 DU PASS 프로젝트, 정보보안 Discord 커뮤니티 Vestia를 소개하는 정적 웹사이트입니다. 외부 API 키나 원본 프로젝트 소스 없이 실행됩니다.

## 나중에 수정할 곳

| 바꿀 내용 | 파일과 찾을 위치 |
| --- | --- |
| 첫 화면 문구, 프로젝트 소개, 상세 글 | `index.html`에서 `id="apg"` 또는 `id="du-pass"` 검색 |
| Vestia 설명과 Discord 초대 링크 | `index.html`에서 `id="vestia"` 검색. ‘Vestia 입장하기’ 버튼의 링크 수정 |
| 탭 아이콘 | `vestia-logo.png` 파일 교체. `index.html`의 `rel="icon"`이 사용 |
| 헤더의 VESTIA 로고 | `vestia-header.png` 파일 교체. 크기와 잘림 범위는 `styles.css`의 `.wordmark-logo`에서 조절 |
| 색상, 글자 크기, 여백, 모바일 화면 | `styles.css`의 맨 위 `:root`와 아래쪽 `@media` 규칙 |
| APG 예시 결과와 DU PASS 출석 결과 | `demo.js` 맨 위 `domainSamples`, `attendanceSamples` |

GitHub에서 파일을 열고 연필 아이콘으로 수정한 뒤 커밋하면 Pages에 반영됩니다. `index.html`에서 CSS와 JS 파일 뒤의 `?v=` 숫자는 브라우저 캐시를 갱신할 때 올리는 용도입니다.

## 체험 데이터

APG 체험은 두 가상 주소의 예시 점수와 **모의 위협 일치 결과**를 보여줍니다. DU PASS 체험은 비콘 신호를 웹에서 재현합니다. 실제 사이트 조회나 블루투스 연결은 수행하지 않습니다. 점수나 결과를 바꿀 때는 `index.html`의 설명과 `demo.js`의 예시 값이 서로 맞는지 확인해 주세요.

실제 API 키, 기관 내부 점검 결과, 공개하지 않기로 한 자료는 이 저장소에 넣지 마세요.
