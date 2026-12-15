# Monorepo Git Hooks Automation

A cross-platform native Git Hooks automation system for managing builds and tests in a multi-technology monorepo.

The hooks automatically detect changed applications and execute only the relevant build and test validations.

## 1. Developer Setup

Follow these steps after cloning the repository to configure the shared Git Hooks.

### Step 1: Clone the Repository

```bash
git clone https://example.com/your-organization/your-repository.git
cd your-repository
```

### **Step 2: Install Required Tools**
Install the tools required by the applications in this monorepo.

| Tool | Required for |
|---|---|
| Git | Version control and Git Hooks |
| .NET SDK | .NET API |
| Python | FastAPI |
| uv | Python environment and dependency management |
| Node.js | React and Angular |
| npm | Frontend dependencies |

Verify the installations:

```shell
git --version
dotnet --version
python --version
uv --version
node --version
npm --version
```

### **Step 3: Configure Git Hooks**
Run the following command from the repository root:

```shell
git config --local core.hooksPath .githooks
```

This configures Git to execute hooks from the repository's `.githooks` directory instead of its default hooks directory.

### **Step 4: Verify the Configuration**
Check the configured hooks directory:

```shell
git config --get core.hooksPath
```

Expected output:

```text
.githooks
```

Verify that both hook files are present:

```shell
ls -la .githooks/
```

Expected structure:

```text
.githooks/
├── pre-commit
└── pre-push
```

### **Step 5: Install Application Dependencies**
Install dependencies for the applications you intend to build or test.

**FastAPI**

```shell
uv sync --directory backend/fastapi
```

**React**

```shell
npm ci --prefix frontend/react
```

**Angular**

```shell
npm ci --prefix frontend/angular
```

**.NET API**

```shell
dotnet restore backend/dotnet-api
```

Application dependencies are managed separately. The Git Hooks setup does not install application-specific dependencies.

**Setup completed!** The shared Git Hooks are now configured and will execute automatically during Git commits and pushes.

## **2. Project Overview**
This monorepo contains four demo applications:

| Layer | Application | Technology |
|---|---|---|
| Backend | `dotnet-api` | .NET |
| Backend | `fastapi` | Python / FastAPI |
| Frontend | `react` | React / Vite |
| Frontend | `angular` | Angular |

A centralized native Git Hooks implementation manages application-specific validation using shell scripts.

Two Git Hooks are configured:

- **Pre-commit:** Detects staged application changes and builds affected applications.
- **Pre-push:** Detects pushed commits and tests affected applications.

## **3. How It Works**

### **Pre-commit: Build Validation**
The pre-commit hook executes whenever a developer runs:

```shell
git commit -m "your commit message"
```

The hook:

1. Detects files staged for commit.
2. Identifies affected application directories.
3. Executes build or compilation commands only for affected applications.
4. Displays application-level progress and results.
5. Allows the commit if all affected application builds succeed.
6. Blocks the commit if any application build fails.

Build commands:

| Application | Build command |
|---|---|
| React | `npm --prefix frontend/react run build` |
| Angular | `npm --prefix frontend/angular run build` |
| FastAPI | `uv run --directory backend/fastapi python -m compileall -q src` |
| .NET API | `dotnet build backend/dotnet-api/DotnetApi.csproj` |

### **Pre-push: Test Validation**
The pre-push hook executes whenever a developer runs:

```shell
git push origin branch-name
```

The hook:

1. Reads the references being pushed.
2. Determines which commits are included in the push.
3. Detects files changed in those commits.
4. Identifies affected applications.
5. Executes tests only for affected applications.
6. Displays application-level progress and test results.
7. Allows the push if all affected application tests succeed.
8. Blocks the push if any application test fails.

Test commands:

| Application | Test command |
|---|---|
| React | `npm --prefix frontend/react run test` |
| Angular | `npm --prefix frontend/angular run test -- --watch=false` |
| FastAPI | `uv run --directory backend/fastapi pytest` |
| .NET API | `dotnet test` on the test project |

The .NET test project is located at:

```text
backend/dotnet-api/tests/DotnetApi.Tests/
```

## **4. Push Validation and Branch Comparison**
The pre-push hook determines which commits need validation by comparing local and remote references.

### **First Push of a Feature Branch**
When a feature branch is pushed for the first time, it does not have an existing remote branch to compare against.

The hook uses the remote default branch as its baseline, normally `origin/main`.

Conceptually:

```mermaid
gitGraph
    commit id: "main"
    branch feature/new-feature
    commit id: "Commit A"
    commit id: "Commit B"
    commit id: "Commit C"
```

The hook identifies changes introduced by the feature branch relative to the baseline.

### **Subsequent Pushes of the Same Branch**
After the feature branch has been pushed once, the hook compares the new local commits against the previous remote version of that same branch.

Conceptually:

```shell
git rev-list <REMOTE_SHA>..<LOCAL_SHA>
```

This ensures that only newly introduced commits are considered during subsequent pushes.

A new feature branch is not compared against another developer's feature branch.

### **Multiple Commits**
If multiple commits are included in a push, the hook examines their changed files and identifies all affected applications.

Each affected application is tested once per push, even if multiple commits modify that application.

## **5. Daily Development Workflow**
After completing the initial setup, developers can continue using normal Git commands.

### **Commit Changes**

```shell
git add .
git commit -m "your commit message"
```

The pre-commit hook automatically:

1. Detects staged changes.
2. Identifies affected applications.
3. Executes their build commands.
4. Allows or blocks the commit based on the results.

### **Push Changes**

```shell
git push origin main
```

The pre-push hook automatically:

1. Detects commits included in the push.
2. Identifies affected applications.
3. Executes their test commands.
4. Allows or blocks the push based on the results.

### **Example: React-Only Changes**
Suppose a developer modifies:

```text
frontend/react/src/App.jsx
frontend/react/src/App.test.jsx
```

During commit:

- React build executes.
- .NET build is skipped.
- FastAPI compilation is skipped.
- Angular build is skipped.

During push:

- React tests execute.
- Tests for unrelated applications are skipped.

This avoids unnecessary builds and tests across the monorepo.

## **6. Repository Structure**

```text
githooks-demo-project/
|
|-- .githooks/
|   |-- pre-commit
|   `-- pre-push
|
|-- backend/
|   |-- dotnet-api/
|   |   |-- DotnetApi.csproj
|   |   `-- tests/
|   |       `-- DotnetApi.Tests/
|   `-- fastapi/
|
|-- frontend/
|   |-- react/
|   `-- angular/
|
`-- README.md
```

## **7. Application Commands**
The following commands can also be executed manually from the repository root.

### **.NET API**
Build:

```shell
dotnet build backend/dotnet-api/DotnetApi.csproj
```

Test:

```shell
dotnet test backend/dotnet-api/tests/DotnetApi.Tests/DotnetApi.Tests.csproj
```

### **FastAPI**
Compile:

```shell
uv run --directory backend/fastapi python -m compileall -q src
```

Test:

```shell
uv run --directory backend/fastapi pytest
```

### **React**
Build:

```shell
npm --prefix frontend/react run build
```

Test:

```shell
npm --prefix frontend/react run test
```

### **Angular**
Build:

```shell
npm --prefix frontend/angular run build
```

Test:

```shell
npm --prefix frontend/angular run test -- --watch=false
```

## **8. Adding a New Application**
When adding another application to the monorepo, update the application detection and command definitions in the relevant `.githooks` scripts.

### **Step 1: Register the Application Directory**
Add the new application's directory to the application mappings used by the hooks.

For example:

```text
services/new-app/
```

### **Step 2: Register Build and Test Commands**
Add the application's build command to `.githooks/pre-commit` and its test command to `.githooks/pre-push`.

### **Step 3: Verify the Integration**
Test the new application by modifying a file inside its directory and checking that:

- Only the new application's build executes during commit.
- Only the new application's tests execute during push.

Ensure the required runtime and dependencies are available on developer machines.

## **9. Troubleshooting**

### **Git Hooks Are Not Executing**
Check the configured hooks directory:

```shell
git config --get core.hooksPath
```

Expected output:

```text
.githooks
```

If the configuration is missing or incorrect:

```shell
git config --local core.hooksPath .githooks
```

### **Hook Files Are Missing**
Check whether the current branch contains the hook files:

```shell
ls -la .githooks/
```

If the directory is missing, update your branch with the branch containing the shared Git Hooks implementation.

### **Permission Denied While Executing Hooks**
Check the committed file permissions:

```shell
git ls-files --stage .githooks/
```

The expected file mode is `100755`.

If the executable permission is missing, run:

```shell
chmod +x .githooks/pre-commit
chmod +x .githooks/pre-push
```

Then stage and commit the permission changes.

### **Application Dependencies Are Missing**
FastAPI:

```shell
uv sync --directory backend/fastapi
```

React:

```shell
npm ci --prefix frontend/react
```

Angular:

```shell
npm ci --prefix frontend/angular
```

.NET:

```shell
dotnet restore backend/dotnet-api
```

### **Build or Test Validation Fails**
Run the failing application's command manually from the repository root to identify the issue.

For example:

```shell
npm --prefix frontend/react run build
```

Or:

```shell
dotnet test backend/dotnet-api/tests/DotnetApi.Tests/DotnetApi.Tests.csproj
```

The hooks also display error details when an application build or test fails.

## **10. Important Notes**

- Git Hooks execute locally on each developer's machine.
- Every developer must configure `core.hooksPath` once after cloning the repository.
- The `.githooks` directory is version-controlled and shared through the repository.
- Application runtimes and dependencies must be available before their respective builds and tests can execute.
- The initial push of a feature branch uses the remote default branch as its baseline.
- Subsequent pushes compare against the previous remote version of that same branch.
- Git Hooks provide an additional local validation layer. CI/CD pipelines should still perform authoritative validation.
- Git Hooks can be bypassed using `--no-verify`. This should not replace proper CI/CD checks.

## **11. Key Benefits**

- Centralized native Git Hooks configuration.
- Simple one-time setup for new developers.
- Supports multiple programming languages and frameworks.
- No separate Python-based Git Hooks engine or installation script.
- Builds and tests only affected applications.
- Handles multiple commits and pushed references.
- Provides application-level progress and validation summaries.
- Reduces unnecessary build and test execution.
- Maintains a consistent development workflow.

**Goal:** Developers should clone the repository, configure the shared Git Hooks once, install the required application dependencies, and continue using their normal Git workflow. 🚀
