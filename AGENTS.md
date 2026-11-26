# 브랜치와 PR 작업 규칙

- 브랜치 생성 전 `git status`로 사용자 변경을 확인하고 `git fetch origin`으로 원격 상태를 갱신한다.
- 실제 PR 대상 브랜치를 먼저 정한다. 기능 작업은 `dev`, 배포 PR은 `dev` → `main`이다.
- 로컬 대상 브랜치에서 시작할 때는 `git pull --ff-only origin <대상 브랜치>`를 실행한다. 로컬 브랜치를 사용하지 않으면 갱신한 `origin/<대상 브랜치>`에서 바로 작업 브랜치를 만든다. `dev` 대상 기능 브랜치를 `main`에서 만들지 않는다.
- PR 생성 직전에도 `git fetch origin`을 실행하고, 원격 추적 브랜치가 있는 작업 브랜치는 `git pull --ff-only`로 동기화한다. 분기되거나 충돌하면 강제로 덮어쓰지 말고 이력을 확인한다.
- `git log origin/<대상 브랜치>..HEAD --oneline`과 `git diff origin/<대상 브랜치>...HEAD --stat` 및 실제 diff를 확인한다. 해당 작업의 커밋과 파일만 포함되어야 한다. 과거 배포 이력이나 무관한 파일이 섞이면 PR 전에 기준 브랜치를 바로잡는다.
- PR 생성 후 GitHub의 base/head, 커밋 목록, 변경 파일을 다시 확인한다. 기능 PR은 squash, 배포 PR은 merge commit을 사용한다.
- 원격 이력 재작성이 필요한 경우 원본을 보존하고 확인한 원격 SHA를 지정한 `--force-with-lease`를 사용한다. 일반 `--force`는 사용하지 않는다.
