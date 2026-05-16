# Simple Calculator

HTML, CSS, JavaScript로 구현한 심플한 웹 기반 계산기 애플리케이션입니다.

## 🚀 기능 (Features)

*   **기본 사칙연산:** 덧셈(+), 뺄셈(-), 곱셈(*), 나눗셈(/) 기능 지원
*   **키보드 지원:** 화면의 버튼 클릭뿐만 아니라 키보드(숫자, 연산자, Enter, Backspace, Esc 등)를 통한 입력 지원
*   **읽기 전용 입력창:** 사용자가 직접 텍스트를 입력하는 것을 방지하여 계산 오류 방지 (`readonly` 속성 사용)
*   **계산 기록 저장:** JavaScript의 `eval()` 함수를 사용하여 식을 계산하며, 최근 5개의 계산 기록을 저장합니다. (기록은 브라우저 개발자 도구의 **Console** 탭에서 확인 가능합니다.)
*   **심플한 UI:** 직관적이고 깔끔한 디자인 적용

## 🛠️ 사용 기술 (Tech Stack)

*   HTML5
*   CSS3
*   Vanilla JavaScript

## 💻 실행 방법 (How to Run)

1.  이 저장소를 클론(Clone)하거나 소스 코드를 다운로드합니다.
2.  `index.html` 파일을 웹 브라우저(Chrome, Edge, Safari 등)에서 더블클릭하여 엽니다.
3.  화면의 버튼을 클릭하거나 키보드를 사용하여 계산기를 사용합니다.

## ⚙️ CI/CD (GitHub Actions 자동 배포)

이 프로젝트는 GitHub Actions 워크플로우를 통해 `main` 브랜치에 코드가 푸시(Push)될 때마다 **GitHub Pages**로 자동 배포됩니다.

*   **Workflow 파일 위치:** `.github/workflows/main.yml`
*   **작동 방식:** 
    1.  **Build:** 저장소의 파일들을 아티팩트(artifact)로 묶어 업로드합니다.
    2.  **Deploy:** 생성된 아티팩트를 GitHub Pages 환경에 배포합니다.
*   **배포 상태 확인:** 저장소의 **Actions** 탭에서 `Deploy to GitHub Pages` 워크플로우의 실행 및 배포 상태를 실시간으로 확인할 수 있습니다.

> **💡 GitHub Pages 설정 참고 (저장소 관리자용):**
> GitHub Pages 자동 배포를 활성화하려면, 해당 GitHub 저장소의 `Settings` > `Pages` 메뉴로 이동하여 **Build and deployment** 섹션의 **Source**를 `GitHub Actions`로 설정해야 합니다.
