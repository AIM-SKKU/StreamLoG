# StreamLoG 프로젝트 페이지

`index.html`을 브라우저에서 열면 논문 페이지를 볼 수 있습니다. 폴더 전체를 같은 구조로 정적 웹 호스팅에 올릴 수 있습니다.

- `paper.js`에서 제목, 저자, 자료 링크, 대표 그림과 `themeColor`를 수정합니다. `sectionFiles`가 본문과 상단 메뉴의 순서를 정합니다.
- `sections/`에서 Motivation, Abstract, Method, Results, Citation을 각각 편집합니다. 표의 수치는 `sections/results.js`에 있습니다.
- Motivation 영상을 준비하면 파일을 `assets/`에 넣고 `sections/motivation.js`의 `loopMedia.src`에 경로를 입력합니다. 영상은 기본적으로 본문 너비에 맞습니다. 영상 설정에 `width: "wide"`를 추가하면 큰 화면에서 영상만 더 넓게 표시됩니다. Motivation에서는 `loopMedia` 안에 넣으세요. 와이드 영상은 원본 비율로 재생됩니다.
- Code 버튼에는 임시 저장소 주소가 들어 있습니다. 공개 전에 `paper.js`의 `resources`에서 실제 주소를 확인하세요.
- 라이트·다크 모드의 헤더는 같은 [명륜당 벡터 SVG](sources/myeongnyundang-color-vector.svg)를 표시합니다. 테마마다 다른 그림을 쓰려면 `lab.landmarkDark`에 다크모드용 경로를 추가하세요. [채색화 PNG 원본](sources/myeongnyundang-color.png)과 [펜화 PDF 원본](sources/myeongnyundang-transparent.pdf)을 제공합니다.
