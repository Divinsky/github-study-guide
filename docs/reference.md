# GitHub Glossary and GH-600 Reference

This is a plain-English glossary for someone studying GitHub and GH-600 who is still learning what everything is called.

Quick correction: as of May 31, 2026, the official Microsoft Learn study guide lists **GH-600** as **Developing in Agentic AI Systems**. The broader **GitHub Foundations** exam is listed separately as **GH-900**. This reference covers the GitHub basics you need first, then the GH-600 agentic AI vocabulary.

Official sources:

- GH-600 study guide: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-600
- GH-900 GitHub Foundations study guide: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900
- GitHub Docs: https://docs.github.com

## Mental Model

Git is the version-control tool. GitHub is the web platform built around Git.

Think of it like this:

- **Repository**: the project folder with history.
- **Commit**: a saved snapshot of changes.
- **Branch**: a separate line of work.
- **Pull request**: a request to merge one branch into another.
- **Issue**: a tracked task, bug, idea, or discussion point.
- **GitHub Actions**: automation that runs from repository events.
- **Codespaces**: a cloud development environment.
- **Copilot**: GitHub's AI assistant for coding and software work.
- **Agent**: an AI system that can reason, use tools, and perform tasks.
- **Guardrail**: a rule or control that keeps agents, users, or workflows safe.

## Git Basics

**Version control**: A system for tracking changes over time. It lets you see history, compare versions, undo mistakes, and collaborate.

**Git**: A distributed version-control system. "Distributed" means every clone usually has its own copy of the project history.

**Repository / repo**: A project tracked by Git. It contains files plus the hidden `.git` history.

**Working tree / working directory**: The files you are actively editing on your machine.

**Staging area / index**: The place where you prepare changes before committing them.

**Commit**: A saved checkpoint in Git history. A commit has an ID, author, timestamp, message, and file changes.

**Commit SHA / hash**: The unique ID for a commit, such as `a1b2c3d`.

**Commit message**: The short explanation attached to a commit.

**Branch**: A movable pointer to a line of commits. Branches let you work on changes separately from the main code.

**Default branch**: The primary branch of a repository, often named `main`.

**Feature branch**: A branch created for one feature, bug fix, or experiment.

**Checkout / switch**: Moving your working directory to another branch or commit.

**Merge**: Combining changes from one branch into another.

**Merge commit**: A commit created when Git joins two histories.

**Fast-forward merge**: A merge where Git only moves the branch pointer forward because there is no divergent history.

**Rebase**: Replaying commits on top of another commit. It rewrites commit history.

**Cherry-pick**: Applying one specific commit from another branch.

**Conflict / merge conflict**: A situation where Git cannot automatically combine changes. A person must choose the correct result.

**Diff**: A view of what changed between versions.

**Patch**: A portable set of changes, often represented as a diff.

**Blame**: A view that shows which commit last changed each line of a file.

**Tag**: A named pointer to a commit, often used for releases like `v1.0.0`.

**Remote**: A copy of a repository hosted somewhere else, such as GitHub.

**origin**: The default name Git gives to the remote you cloned from.

**Clone**: Downloading a repository to your machine with full Git history.

**Fork**: A personal copy of someone else's GitHub repository under your account or organization.

**Pull**: Fetching changes from a remote and integrating them into your current branch.

**Fetch**: Downloading remote changes without merging them.

**Push**: Uploading your local commits to a remote.

**Upstream**: The original repository or branch that your copy tracks.

**HEAD**: The current commit or branch your working directory is based on.

**Detached HEAD**: When you are looking at a specific commit instead of working on a branch.

**Untracked file**: A file Git sees but is not tracking yet.

**Modified file**: A tracked file that has changed since the last commit.

**Staged file**: A changed file marked to be included in the next commit.

**Ignored file**: A file Git intentionally skips because it matches `.gitignore`.

**`.gitignore`**: A file listing files or patterns Git should not track, such as build output or secrets.

## GitHub Account and Organization Terms

**GitHub account**: A user's identity on GitHub.

**Personal account**: An account owned by an individual person.

**Organization / org**: A shared GitHub account for teams or companies.

**Enterprise**: A higher-level GitHub structure for managing multiple organizations, policies, users, and billing.

**Enterprise Managed Users / EMU**: A GitHub Enterprise setup where user accounts are controlled by the company identity provider.

**Team**: A group inside an organization used to manage permissions and mentions.

**Member**: A user who belongs to an organization.

**Owner**: A user with administrative control over an organization or repository.

**Collaborator**: A user given access to a repository.

**Role**: A permission level, such as read, triage, write, maintain, or admin.

**Seat**: A licensed user slot in a paid GitHub plan.

**Billing**: The area for managing paid features, seats, usage, and invoices.

**Audit log**: A record of important actions in an organization or enterprise.

## Repository Structure

**README**: The front-page documentation for a repository.

**LICENSE**: A file that says how others may use, copy, modify, or distribute the project.

**CONTRIBUTING**: Guidelines for contributing to a project.

**CODEOWNERS**: A file that automatically requests reviews from specific people or teams for certain files.

**SECURITY**: A file explaining how to report security vulnerabilities.

**Issue templates**: Pre-filled forms or Markdown templates for new issues.

**Pull request templates**: Pre-filled descriptions for new pull requests.

**Repository template**: A repository that can be used as a starting point for new repositories.

**Wiki**: A documentation area attached to a repository.

**GitHub Pages**: A feature for publishing static websites from a repository.

**Gist**: A lightweight way to share snippets, notes, or small files.

**Release**: A packaged version of a project, usually attached to a tag.

**Asset**: A file attached to a release, such as a ZIP, binary, or installer.

**Archive**: A downloadable snapshot of repository code.

**Insights**: Repository analytics such as contributors, traffic, commits, dependency graph, and activity.

**Stars**: A way users bookmark or show interest in a repository.

**Watch**: A setting controlling notifications for repository activity.

**Fork network**: The set of repositories forked from the same original project.

## Collaboration Terms

**Issue**: A tracked unit of work, question, bug, feature request, or discussion item.

**Assignee**: The person responsible for an issue or pull request.

**Label**: A colored tag used to categorize issues and pull requests.

**Milestone**: A group of issues or pull requests tied to a goal, release, or deadline.

**Discussion**: A forum-style conversation area for questions, ideas, announcements, or community talk.

**Pull request / PR**: A proposed set of changes from one branch into another.

**Base branch**: The branch a pull request wants to merge into.

**Compare branch / head branch**: The branch containing the proposed changes.

**Review**: Feedback on a pull request.

**Approval**: A review state that says the reviewer accepts the changes.

**Request changes**: A review state that blocks or discourages merging until changes are made.

**Comment**: Feedback left on an issue, pull request, commit, or specific line.

**Review thread**: A conversation attached to a particular part of a pull request diff.

**Resolve conversation**: Marking a review thread as handled.

**Suggested change**: A reviewer-provided code edit that can be committed from the GitHub UI.

**Draft pull request**: A pull request not ready for full review or merge yet.

**Linked issue**: An issue connected to a pull request, often closed automatically when the PR merges.

**Closing keyword**: Text such as `Fixes #123` that links and closes an issue when the PR merges.

**Mention**: Using `@username` or `@team` to notify people.

**Saved reply**: A reusable comment template.

**Notification**: An alert about repository activity.

**Inbox**: GitHub's notification management area.

**Subscribe / unsubscribe**: Start or stop receiving notifications for a thread.

## GitHub Flow

**GitHub Flow**: A lightweight collaboration model:

1. Create a branch.
2. Make commits.
3. Open a pull request.
4. Discuss and review.
5. Run checks.
6. Merge.
7. Delete the branch when done.

**Trunk-based development**: A workflow where developers keep changes small and integrate into the main branch frequently.

**Protected branch**: A branch with rules that restrict direct pushes or require checks and reviews.

**Branch protection rule**: A rule requiring things like reviews, passing checks, signed commits, or linear history.

**Ruleset**: A newer policy mechanism for applying rules across branches, tags, or repositories.

**Required review**: A rule requiring one or more approvals before merge.

**Required status check**: A rule requiring specific automated checks to pass before merge.

**Linear history**: A history without merge commits, often enforced with squash or rebase merges.

**Merge methods**:

- **Merge commit**: Preserves full branch history.
- **Squash merge**: Combines all PR commits into one commit.
- **Rebase merge**: Replays PR commits onto the base branch without a merge commit.

## GitHub Actions and CI/CD

**GitHub Actions**: GitHub's automation platform.

**Workflow**: An automated process defined in a YAML file under `.github/workflows/`.

**YAML**: A human-readable configuration format used by GitHub Actions.

**Event**: Something that triggers a workflow, such as `push`, `pull_request`, or `workflow_dispatch`.

**Job**: A group of steps that runs on the same runner.

**Step**: One command or action within a job.

**Action**: A reusable automation component.

**Runner**: The machine that executes a workflow job.

**GitHub-hosted runner**: A runner provided by GitHub.

**Self-hosted runner**: A runner provided and managed by you or your organization.

**Matrix**: A way to run the same job across multiple versions, platforms, or settings.

**Artifact**: A file produced by a workflow and saved for later review or download.

**Cache**: Saved dependencies or build files reused to make future workflow runs faster.

**Secret**: An encrypted value used by workflows, such as an API key.

**Variable**: A configuration value available to workflows.

**Environment**: A named deployment target such as `staging` or `production`.

**Environment protection rule**: A rule requiring approval or checks before deploying to an environment.

**CI / Continuous Integration**: Automatically building and testing changes.

**CD / Continuous Delivery or Deployment**: Automatically preparing or releasing changes.

**Status check**: A pass/fail result reported to a commit or pull request.

**Workflow dispatch**: A manually triggered workflow.

**Reusable workflow**: A workflow called by another workflow.

**Composite action**: An action made from multiple steps.

**OIDC / OpenID Connect**: A secure way for workflows to authenticate to cloud providers without long-lived secrets.

## Codespaces, Dev Containers, and Editors

**GitHub Codespaces**: A cloud-hosted development environment connected to a repository.

**Codespace**: One running or stopped development environment.

**Dev container**: A containerized development environment configured with `devcontainer.json`.

**`devcontainer.json`**: A file that defines tools, extensions, ports, and setup commands for a dev container.

**Port forwarding**: Exposing a service running inside a codespace so it can be viewed in a browser.

**github.dev**: A lightweight browser-based editor for GitHub repositories. It is good for quick edits but does not provide a full compute environment like Codespaces.

**GitHub Desktop**: A desktop app for using Git and GitHub with a visual interface.

**GitHub Mobile**: A mobile app for reviewing, merging, triaging, and responding to GitHub activity.

## Security, Privacy, and Administration

**Private repository**: A repository visible only to authorized users.

**Public repository**: A repository visible to everyone.

**Internal repository**: A repository visible inside an enterprise.

**2FA / two-factor authentication**: A second login factor beyond a password.

**Passkey**: A passwordless login credential based on device or platform authentication.

**Personal access token / PAT**: A token used instead of a password for GitHub API or Git operations.

**Fine-grained PAT**: A PAT scoped to specific repositories and permissions.

**SSH key**: A cryptographic key used to authenticate Git operations.

**Deploy key**: An SSH key attached to one repository, often for deployment automation.

**Secret scanning**: GitHub scanning for leaked secrets such as keys or tokens.

**Push protection**: A feature that can block pushes containing detected secrets.

**Dependabot**: GitHub automation that finds dependency vulnerabilities and can open update PRs.

**Dependency graph**: GitHub's understanding of a repository's package dependencies.

**Security advisory**: A private or public notice about a vulnerability.

**Code scanning**: Static analysis that finds security or code quality issues.

**CodeQL**: GitHub's semantic code analysis engine used for code scanning.

**Advanced Security**: GitHub's advanced security feature set, including code scanning, secret scanning, and dependency review in supported plans.

**Least privilege**: Giving users, tokens, apps, workflows, or agents only the access needed to do their job.

**Compliance**: Meeting required policies, regulations, or organizational standards.

**Responsible AI**: Designing AI systems to be safe, fair, accountable, transparent, and controlled.

## Projects and Planning

**GitHub Projects**: A planning and tracking tool for issues, pull requests, and draft items.

**Project item**: A card or row in a project.

**Board layout**: A Kanban-style project view.

**Table layout**: A spreadsheet-like project view.

**Roadmap layout**: A timeline-style project view.

**Field**: A project data column such as status, priority, size, or date.

**Iteration**: A time-boxed planning period, similar to a sprint.

**Project workflow**: Automation that moves or updates project items.

**Project insights**: Charts and reporting for project progress.

## Open Source and Community

**Open source**: Software with source code available under a license that allows use, study, modification, and distribution.

**Maintainer**: A person responsible for managing a project.

**Contributor**: A person who contributes code, docs, issues, reviews, or other help.

**Good first issue**: A label often used for beginner-friendly tasks.

**Code of Conduct**: Community behavior rules.

**GitHub Sponsors**: A way to financially support maintainers.

**Marketplace**: A place to find GitHub Apps, Actions, and tools.

**InnerSource**: Applying open-source practices inside a private organization.

## GitHub Apps, APIs, and Integrations

**GitHub App**: An integration with fine-grained permissions that can act on repositories or organizations.

**OAuth App**: An integration that acts on behalf of a user after authorization.

**Webhook**: An HTTP notification sent when an event happens in GitHub.

**REST API**: GitHub's HTTP API organized around resources and endpoints.

**GraphQL API**: GitHub's query language API where clients ask for exactly the data they need.

**Rate limit**: The maximum number of API requests allowed in a time window.

**Installation**: A GitHub App being installed on an account or repository.

**Permission scope**: The access an app or token is allowed to use.

## GitHub Copilot and AI Terms

**GitHub Copilot**: GitHub's AI coding assistant.

**Copilot Chat**: A chat interface for asking coding and repository questions.

**Copilot completions**: Inline code suggestions while typing.

**Copilot Business**: Copilot plan for organizations with administrative controls.

**Copilot Enterprise**: Copilot plan with enterprise-level controls and deeper GitHub context.

**Agent Mode**: A mode where Copilot can plan and perform multi-step coding tasks, using tools where available.

**Multi-model support**: The ability to choose between different AI models for a task.

**Custom instructions**: Repository or organization guidance that tells Copilot or an agent how to behave.

**Copilot setup steps**: Instructions or automation that prepare an environment so Copilot or agents can work effectively.

## GH-600 Agentic AI Core Terms

**Agent**: An AI system that can plan, reason, use tools, and take actions toward a goal.

**Agentic AI**: AI that does more than answer; it can pursue tasks through steps and tool use.

**Autonomy**: How much an agent can do without human approval.

**Autonomy level**: A classification of what the agent may do alone versus what requires approval.

**Human-in-the-loop**: A workflow where a human reviews, approves, corrects, or stops agent actions.

**Planning**: The agent deciding what steps are needed.

**Reasoning**: The agent evaluating information, constraints, risks, and next actions.

**Action / execution**: The agent actually doing something, such as editing code, calling a tool, opening a PR, or running a workflow.

**Plan/action separation**: Keeping the planning stage distinct from execution so the plan can be inspected before work begins.

**Structured plan**: A plan in a predictable format, such as a checklist or JSON-like object.

**Success criteria**: The conditions that define whether an agent completed the task correctly.

**Input**: The information or task given to an agent.

**Output**: What the agent produces, such as code, a pull request, logs, test results, or documentation.

**Inspectable artifact**: A reviewable output such as a plan, diff, log, workflow artifact, report, or PR.

**SDLC / Software Development Lifecycle**: The process of planning, building, testing, reviewing, deploying, and maintaining software.

**System of record**: The authoritative place where decisions, code, issues, PRs, logs, or artifacts are stored. For GH-600, GitHub is often the system of record.

**Control plane**: The place where permissions, workflow rules, approvals, and operations are managed.

**Anti-pattern**: A common bad practice that appears useful but creates problems.

**Agent anti-pattern examples**:

- Letting agents make risky changes without review.
- Giving agents broad permissions they do not need.
- Hiding plans, logs, or reasoning from reviewers.
- Allowing stale context to drive decisions.
- Letting multiple agents edit the same files without coordination.

## Tools, MCP, and Environment Interaction

**Tool use**: An agent calling external capabilities, such as search, GitHub APIs, file editing, test runners, or CI systems.

**Tool permission**: The specific access an agent has for a tool.

**Execution context**: The environment where an agent runs, including repository, branch, files, credentials, network, and operating system.

**Scope**: The boundary of what an agent can see or change.

**Repository-scoped agent**: An agent limited to one repository.

**Branch-scoped agent**: An agent limited to a specific branch or branch pattern.

**CI-invoked agent**: An agent triggered from a CI workflow.

**Autonomous action**: An action the agent performs without step-by-step human direction.

**Rollback**: Returning a system or codebase to a previous good state.

**Retry**: Trying an operation again after a failure.

**Escalation path**: The defined process for handing a problem to a human, team, or safer workflow.

**Traceability**: The ability to connect an action to who or what did it, why, when, and with what result.

**Accountability**: Clear ownership and auditability for decisions and actions.

**MCP / Model Context Protocol**: A protocol that lets AI systems connect to tools and data sources in a standardized way.

**MCP server**: A server that exposes tools or resources for an AI agent to use.

**MCP registry**: A place where MCP servers can be listed or discovered.

**MCP allow list**: A list of approved MCP servers or tools an agent is allowed to use.

**Remote MCP server**: An MCP server hosted remotely rather than locally.

## Memory, State, and Context

**Context**: The information available to an agent at a given moment.

**Short-term memory**: Temporary information used during the current task or session.

**Long-term memory**: Information preserved across sessions or tasks.

**External memory**: Memory stored outside the model, such as files, issues, databases, vector stores, or GitHub artifacts.

**State**: The current progress and facts of a task.

**Durable artifact**: A saved record that persists after an agent session ends, such as a PR comment, issue update, log, or artifact file.

**Memory expiration**: Rules for when memory should stop being used.

**Memory pruning**: Removing old, irrelevant, redundant, or risky memory.

**Memory reset**: Clearing memory to avoid stale or harmful context.

**Context drift**: When an agent's working understanding slowly diverges from the true task, current code, or prior decisions.

**Stale context**: Outdated information that may cause wrong decisions.

**Conflicting context**: Two sources of information that disagree.

**Resume**: Continuing work from saved state without starting over.

## Evaluation, Error Analysis, and Tuning

**Evaluation / eval**: A way to judge whether an agent's output is correct, safe, useful, and aligned with the task.

**Evaluation signal**: Evidence used to judge quality, such as tests, scans, review comments, lint results, runtime behavior, or human ratings.

**Qualitative signal**: Human judgment, such as reviewer feedback or usefulness.

**Quantitative signal**: Numeric evidence, such as pass rate, latency, number of failures, or test coverage.

**Automated scan**: A tool-run check such as code scanning, secret scanning, dependency scanning, linting, or tests.

**Error analysis**: Studying failures to understand what went wrong.

**Root cause**: The underlying reason a failure happened.

**Reasoning error**: The agent misunderstood, made a bad inference, or chose the wrong plan.

**Tool misuse**: The agent used the wrong tool, wrong arguments, wrong permissions, or wrong sequence.

**Context issue**: The agent had missing, stale, excessive, or conflicting information.

**Environment issue**: The runtime, dependencies, credentials, network, file system, or CI environment caused failure.

**Tuning**: Adjusting instructions, workflows, memory, tools, or constraints to improve future results.

**Operational constraint**: A real-world limit, such as time, permissions, cost, compliance, or deployment rules.

## Multi-Agent Coordination

**Multi-agent workflow**: A process where more than one agent participates.

**Orchestration**: Coordinating agents, tasks, handoffs, ordering, and dependencies.

**Handoff**: Passing work, context, or responsibility from one agent to another.

**Parallel execution**: Multiple agents working at the same time.

**Agent isolation**: Keeping agents separated so they do not overwrite each other or leak context.

**Conflict**: A clash between agents, such as overlapping code changes or contradictory outputs.

**Duplicated effort**: Multiple agents doing the same task unnecessarily.

**Partial execution**: A task that completed only some steps.

**Stalled execution**: A task that stopped making progress.

**Degraded behavior**: Behavior that still runs but performs worse, becomes less reliable, or violates expectations.

**Post-hoc analysis**: Reviewing what happened after execution is complete.

**Lifecycle management**: Adding, updating, replacing, or retiring agents while preserving reliability and auditability.

**Retiring an agent**: Removing an agent from use while keeping records of its past work.

## Guardrails and Accountability

**Guardrail**: A rule, permission, workflow, or check that prevents unsafe or unwanted behavior.

**Policy**: A written or configured rule.

**Approval gate**: A required approval before an action can continue.

**Controlled path**: A safe, defined route for sensitive actions.

**Irreversible action**: An action that cannot easily be undone, such as deleting data or changing production state.

**Compliance-sensitive change**: A change that affects regulated, audited, legal, financial, privacy, or security concerns.

**Security risk**: The chance an action exposes data, weakens controls, or creates vulnerabilities.

**Operational risk**: The chance an action breaks systems, slows delivery, or disrupts users.

**Human judgment action**: A decision that should involve a person because it requires responsibility, ethics, context, or business judgment.

**Velocity**: Speed of delivery.

**Right-sizing approval**: Requiring approval only where it materially reduces risk.

## Common GitHub Files

**`.github/workflows/*.yml`**: GitHub Actions workflow files.

**`.github/ISSUE_TEMPLATE/`**: Issue templates.

**`.github/PULL_REQUEST_TEMPLATE.md`**: Pull request template.

**`.github/CODEOWNERS` or `CODEOWNERS`**: Code ownership rules.

**`README.md`**: Project overview.

**`LICENSE`**: Legal terms for using the project.

**`CONTRIBUTING.md`**: Contribution instructions.

**`SECURITY.md`**: Vulnerability reporting instructions.

**`CODE_OF_CONDUCT.md`**: Community behavior expectations.

**`.gitignore`**: Files Git should ignore.

**`.devcontainer/devcontainer.json`**: Codespaces/dev container configuration.

## Words That Sound Similar

**Git vs GitHub**: Git is the version-control tool. GitHub is the hosting and collaboration platform.

**Clone vs fork**: Clone downloads a repository to your machine. Fork creates your own GitHub copy.

**Fetch vs pull**: Fetch downloads remote changes. Pull downloads and integrates them.

**Commit vs push**: Commit saves changes locally. Push uploads commits to GitHub.

**Branch vs fork**: A branch is inside a repo. A fork is a separate copy of a repo.

**Issue vs pull request**: An issue tracks discussion or work. A pull request proposes code changes.

**Review vs comment**: A review is an official PR feedback state. A comment is a message.

**Action vs workflow**: An action is a reusable component. A workflow is the whole automation file/process.

**Runner vs workflow**: A runner is the machine. A workflow is the automation definition.

**Secret vs variable**: A secret is encrypted and hidden. A variable is plain configuration.

**Codespaces vs github.dev**: Codespaces gives you a real cloud dev environment. github.dev is a lightweight browser editor.

**Copilot completion vs Copilot Chat**: Completion suggests code inline. Chat answers or helps through conversation.

**Agent vs chatbot**: A chatbot mainly responds. An agent can plan, use tools, and take actions.

**Guardrail vs evaluation**: A guardrail prevents or limits behavior. An evaluation measures behavior.

**Memory vs state**: Memory is retained information. State is the current progress and facts of a task.

**Rollback vs retry**: Rollback undoes or restores. Retry attempts again.

## Exam-Focused Study Checklist

For GitHub foundations-style knowledge, make sure you can explain:

- What Git is and how it differs from GitHub.
- What repositories, commits, branches, remotes, forks, and pull requests are.
- How GitHub Flow works.
- What issues, labels, milestones, discussions, notifications, gists, wikis, and Pages are for.
- What README, LICENSE, CONTRIBUTING, CODEOWNERS, and SECURITY files do.
- What GitHub Actions, Codespaces, github.dev, and Copilot do.
- How repository visibility, roles, teams, 2FA, passkeys, branch protection, and organization settings work.
- What GitHub Projects, project views, fields, workflows, and insights are.
- What open source, GitHub Sponsors, Marketplace, and InnerSource mean.

For GH-600 specifically, make sure you can explain:

- How agents fit into the SDLC.
- How to define agent inputs, outputs, and success criteria.
- Why planning, reasoning, and action should be separated.
- How to make agent outputs inspectable through GitHub artifacts, issues, PRs, logs, and checks.
- How to select tools, configure tool permissions, and enforce least privilege.
- What MCP servers, MCP registries, and MCP allow lists are.
- How agents can be scoped to repositories, branches, CI workflows, and environments.
- How retries, rollbacks, escalation paths, traceability, and accountability work.
- How short-term, long-term, and external memory differ.
- How to prevent stale context, conflicting context, and context drift.
- How to evaluate agents using tests, scans, traces, logs, outputs, and human review.
- How to classify failures as reasoning errors, tool misuse, context problems, or environment problems.
- How multi-agent workflows use orchestration, isolation, handoffs, conflict resolution, and lifecycle management.
- How to define autonomy levels and require human approval for risky actions.

## Tiny Practice Prompts

Use these to test yourself:

- Explain a pull request as if I have never used GitHub.
- What happens between opening a PR and merging it?
- Why would a branch protection rule block a merge?
- When would you use a fork instead of a branch?
- What is the difference between a workflow, job, step, action, and runner?
- Why should an agent create a branch and pull request instead of pushing directly to `main`?
- What artifact would prove an agent ran tests?
- What is the safest response if two agents edit the same file differently?
- What kind of memory should expire quickly?
- Which agent actions should require human approval?

