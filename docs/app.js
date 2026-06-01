const questions = [
  ["GitHub Basics", "Git vs GitHub", "What is the best difference between Git and GitHub?", ["Git tracks version history; GitHub hosts repositories and collaboration around Git.", "GitHub tracks version history; Git only runs workflows.", "Git is only for private repositories; GitHub is only for public repositories.", "They are two names for the same product."], 0, "Git is the version-control system. GitHub is the platform for hosting repos, reviewing work, automating workflows, and collaborating."],
  ["GitHub Basics", "Commit", "What is a commit?", ["A saved snapshot of changes in Git history.", "A copy of a repository under your account.", "A request to merge code into another branch.", "A GitHub notification."], 0, "A commit is a checkpoint with an ID, author, timestamp, message, and file changes."],
  ["GitHub Basics", "Branch", "Why do teams create branches?", ["To work on changes separately before merging them.", "To permanently delete old commits.", "To turn an issue into a license.", "To run GitHub Pages."], 0, "Branches let you isolate work such as a bug fix or feature without changing the default branch immediately."],
  ["GitHub Basics", "Fork", "What is a fork?", ["A personal or organization-owned copy of another GitHub repository.", "A branch protection rule.", "A secret stored for Actions.", "A single changed line in a diff."], 0, "Forks are separate repository copies, often used when you do not have direct write access to the original project."],
  ["GitHub Basics", "Clone", "What happens when you clone a repository?", ["You download a copy of the repository and its Git history.", "You create a pull request.", "You publish a release.", "You approve all branch protection rules."], 0, "Cloning puts the repo on your machine so you can inspect, edit, commit, and push changes."],
  ["GitHub Basics", "Pull vs Fetch", "What is the difference between fetch and pull?", ["Fetch downloads remote changes; pull downloads and integrates them.", "Fetch creates a fork; pull creates an issue.", "Fetch deletes local changes; pull deletes remote changes.", "There is no difference."], 0, "Fetch is safer for inspection because it does not merge into your current branch by itself."],
  ["Workflow", "Pull Request", "What is a pull request?", ["A proposed set of changes asking to merge one branch into another.", "A command that downloads a repository.", "A private message to a GitHub user.", "A license template."], 0, "Pull requests are where teams review code, run checks, discuss changes, and decide whether to merge."],
  ["Workflow", "Base Branch", "In a pull request, what is the base branch?", ["The branch the changes are proposed to merge into.", "The branch containing the proposed changes.", "The oldest branch in the repository.", "The branch where Actions artifacts are stored."], 0, "The base branch is the target. The compare or head branch contains the proposed work."],
  ["Workflow", "GitHub Flow", "Which sequence best describes GitHub Flow?", ["Create branch, commit changes, open PR, review and check, merge.", "Delete main, fork Actions, approve secrets, publish a gist.", "Open issue, disable tests, push directly to production.", "Create release, then write the code."], 0, "GitHub Flow is a lightweight branch-and-pull-request workflow."],
  ["Workflow", "Merge Conflict", "What is a merge conflict?", ["A case where Git cannot automatically combine changes.", "A failed login attempt.", "A missing issue label.", "A workflow that ran too slowly."], 0, "Conflicts usually happen when different branches change the same lines or incompatible parts of a file."],
  ["Workflow", "Squash Merge", "What does squash merge do?", ["Combines all pull request commits into one commit on the base branch.", "Creates one issue for every commit.", "Deletes all commit messages.", "Copies a repository to your account."], 0, "Squash merges keep the target branch history compact by turning a PR into one commit."],
  ["Workflow", "Issue", "What is a GitHub issue usually used for?", ["Tracking work, bugs, ideas, or discussion.", "Storing encrypted production secrets.", "Running a job on a runner.", "Changing a commit hash."], 0, "Issues are flexible work-tracking and conversation items."],
  ["Workflow", "CODEOWNERS", "What does CODEOWNERS help with?", ["Automatically requesting reviews from responsible people or teams.", "Encrypting all repository files.", "Changing the repository license.", "Compressing workflow artifacts."], 0, "CODEOWNERS maps paths to users or teams so PRs can request the right reviewers."],
  ["Actions", "Workflow", "In GitHub Actions, what is a workflow?", ["An automated process defined in a YAML file under .github/workflows.", "A GitHub user profile.", "A repository visibility setting.", "A pull request review state."], 0, "Workflows define triggers, jobs, runners, and steps for automation."],
  ["Actions", "Runner", "What is a runner?", ["The machine that executes a GitHub Actions job.", "A user assigned to an issue.", "A branch that only contains tests.", "A package vulnerability."], 0, "Jobs run on GitHub-hosted or self-hosted runners."],
  ["Actions", "Event", "What does an event do in GitHub Actions?", ["Triggers a workflow, such as push or pull_request.", "Stores a secret.", "Approves a review.", "Creates a repository fork."], 0, "Events are the conditions that start workflows."],
  ["Actions", "Job and Step", "Which statement is correct?", ["A job contains steps; steps run commands or actions.", "A step contains repositories; repositories run orgs.", "A secret contains jobs; jobs contain users.", "A release contains branches; branches contain accounts."], 0, "A workflow has jobs, and each job has steps."],
  ["Actions", "Artifact", "What is an artifact in GitHub Actions?", ["A file produced by a workflow and saved for later use or review.", "A branch pointer.", "A repository owner role.", "A source-code license."], 0, "Artifacts can hold reports, screenshots, build outputs, logs, and other workflow results."],
  ["Actions", "Secret", "Why use a GitHub Actions secret?", ["To store sensitive values like tokens without printing them in plain text.", "To make a public repository private.", "To create a merge conflict.", "To replace a pull request review."], 0, "Secrets should hold sensitive credentials used by automation."],
  ["Security", "Branch Protection", "What can branch protection require before merging?", ["Passing checks, reviews, signed commits, or linear history.", "A GitHub Pages domain.", "A gist with the same name.", "Deleting the pull request branch before review."], 0, "Branch protection and rulesets reduce risk on important branches such as main."],
  ["Security", "Least Privilege", "What does least privilege mean?", ["Give users, tokens, apps, and agents only the access needed.", "Give every maintainer admin access by default.", "Avoid using reviews.", "Store secrets in README files."], 0, "Least privilege limits blast radius when something goes wrong."],
  ["Security", "Secret Scanning", "What is secret scanning designed to find?", ["Leaked credentials such as tokens, keys, or passwords.", "Misspelled branch names.", "Unassigned issues.", "Slow CSS selectors."], 0, "Secret scanning helps detect credentials committed or pushed into repositories."],
  ["Security", "Dependabot", "What does Dependabot commonly do?", ["Detects dependency vulnerabilities and can open update pull requests.", "Writes every commit message.", "Approves all pull requests.", "Hosts static websites."], 0, "Dependabot helps keep dependencies safer and more current."],
  ["Security", "CodeQL", "What is CodeQL used for?", ["Semantic code analysis for code scanning.", "Creating project boards.", "Forwarding ports in Codespaces.", "Replacing Git branches."], 0, "CodeQL analyzes source code to find security and quality issues."],
  ["GH-600 Agents", "Agent", "In GH-600 terms, what is an agent?", ["An AI system that can plan, reason, use tools, and take actions toward a goal.", "A Git branch that cannot be merged.", "A repository license manager.", "A static README template."], 0, "An agent goes beyond answering. It can pursue work through steps and tool use."],
  ["GH-600 Agents", "Autonomy", "What does agent autonomy describe?", ["How much an agent can do without human approval.", "The number of stars on a repository.", "The size of a workflow cache.", "Whether a repository has a wiki."], 0, "Autonomy levels help decide which actions are safe for the agent to perform alone."],
  ["GH-600 Agents", "Human-in-the-loop", "Which task most clearly needs a human-in-the-loop approval?", ["Deleting production data or merging a high-risk security change.", "Reading a README file.", "Listing local test files.", "Drafting a non-sensitive study note."], 0, "Risky, irreversible, compliance-sensitive, or judgment-heavy actions should involve human approval."],
  ["GH-600 Agents", "Inspectable Artifact", "Which is the best example of an inspectable artifact?", ["A pull request with a diff, logs, checks, and test output.", "A private thought nobody can review.", "An unrecorded verbal decision.", "A deleted terminal screen."], 0, "Inspectable artifacts let humans audit what happened and whether it was correct."],
  ["GH-600 Agents", "Plan/Action Separation", "Why separate planning from action for an agent?", ["So the plan can be reviewed before the agent changes systems.", "So the agent never needs tools.", "So all changes bypass pull requests.", "So memory never expires."], 0, "Plan review reduces surprise and catches risky or wrong approaches before execution."],
  ["GH-600 Agents", "Tool Permission", "What is the safest default for agent tool permissions?", ["Grant only the specific tools and scopes needed for the task.", "Grant organization admin access for convenience.", "Let the agent choose any credential.", "Disable logs to reduce noise."], 0, "Tool permissions should follow least privilege and be auditable."],
  ["GH-600 Agents", "MCP", "What does MCP help with in agent systems?", ["Standardizing how AI systems connect to tools and data sources.", "Replacing all Git commits.", "Encrypting Markdown headings.", "Turning issues into runner machines."], 0, "Model Context Protocol gives agents a standardized way to use external capabilities."],
  ["GH-600 Agents", "MCP Allow List", "Why maintain an MCP allow list?", ["To restrict agents to approved MCP servers or tools.", "To make every external tool public.", "To avoid writing pull request descriptions.", "To store package-lock files."], 0, "Allow lists help control which external tools an agent can access."],
  ["GH-600 Agents", "Memory", "What is the difference between short-term and long-term memory for agents?", ["Short-term memory is task/session context; long-term memory persists across sessions.", "Short-term memory is always public; long-term memory is always a Git branch.", "Short-term memory stores secrets; long-term memory stores only CSS.", "There is no useful difference."], 0, "Memory design affects privacy, freshness, correctness, and resume behavior."],
  ["GH-600 Agents", "Context Drift", "What is context drift?", ["When an agent's working understanding diverges from the real task or current system.", "When a branch has too many commits.", "When a runner uses Windows instead of Linux.", "When a project field is renamed."], 0, "Agents need fresh, grounded context so they do not act on stale assumptions."],
  ["GH-600 Agents", "Evaluation", "What is an evaluation signal for an agent?", ["Evidence like tests, scans, logs, review feedback, or output quality.", "The agent's favorite color.", "The oldest branch name.", "The number of emojis in a comment."], 0, "Evaluation signals help measure whether the agent did the task correctly and safely."],
  ["GH-600 Agents", "Error Analysis", "If an agent chooses the wrong plan after reading stale docs, what kind of failure is most likely involved?", ["Context issue plus reasoning error.", "GitHub Pages quota issue.", "Release asset compression issue.", "Project board color issue."], 0, "GH-600 expects you to reason about whether failures come from reasoning, tools, context, or environment."],
  ["GH-600 Agents", "Multi-Agent Orchestration", "What does orchestration mean in a multi-agent workflow?", ["Coordinating agents, tasks, handoffs, ordering, and dependencies.", "Making every agent edit the same file at once.", "Deleting all logs after completion.", "Turning every issue into a secret."], 0, "Orchestration keeps multi-agent work organized, traceable, and less conflict-prone."],
  ["GH-600 Agents", "Agent Isolation", "Why isolate agents from each other?", ["To prevent overwrites, context leakage, duplicated work, and conflicts.", "To make all agents share admin credentials.", "To hide outputs from reviewers.", "To prevent pull requests from running checks."], 0, "Isolation is a guardrail for reliability and security in multi-agent systems."],
  ["GH-600 Agents", "Rollback", "What is rollback?", ["Returning code or systems to a previous known-good state.", "Adding another label to an issue.", "Opening a lightweight browser editor.", "Increasing an agent's autonomy."], 0, "Rollback is an important operational safety plan when an agent or automation causes a bad change."],
  ["GH-600 Agents", "Traceability", "What does traceability give you?", ["A way to connect actions to who or what did them, when, why, and with what result.", "A way to skip all reviews.", "A faster CSS build.", "A replacement for repository permissions."], 0, "Traceability supports audits, debugging, accountability, and trust."]
].map((item, index) => ({
  id: index + 1,
  domain: item[0],
  term: item[1],
  prompt: item[2],
  options: item[3],
  answer: item[4],
  why: item[5]
}));

const domains = ["All", "GitHub Basics", "Workflow", "Actions", "Security", "GH-600 Agents"];
const state = {
  domain: "All",
  size: 10,
  mode: "quiz",
  quiz: questions.slice(0, 10),
  index: 0,
  selected: null,
  answers: {},
  missedOnly: false,
  flipped: false,
  finished: false
};

const $ = (id) => document.getElementById(id);

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function filteredQuestions() {
  const base = state.domain === "All" ? questions : questions.filter((q) => q.domain === state.domain);
  if (!state.missedOnly) return base;
  const missedIds = Object.entries(state.answers)
    .filter(([id, value]) => questions.find((q) => q.id === Number(id))?.answer !== value)
    .map(([id]) => Number(id));
  return base.filter((q) => missedIds.includes(q.id));
}

function startQuiz() {
  const pool = filteredQuestions();
  const fallback = state.domain === "All" ? questions : questions.filter((q) => q.domain === state.domain);
  state.quiz = shuffle(pool.length ? pool : fallback).slice(0, Math.min(state.size, pool.length || fallback.length));
  state.index = 0;
  state.selected = null;
  state.answers = {};
  state.finished = false;
  state.flipped = false;
  render();
}

function counts() {
  const answered = Object.entries(state.answers);
  const correct = answered.filter(([id, value]) => questions.find((q) => q.id === Number(id))?.answer === value).length;
  return { correct, missed: answered.length - correct };
}

function currentQuestion() {
  return state.quiz[state.index] || questions[0];
}

function answerQuestion(choice) {
  if (state.selected !== null) return;
  const q = currentQuestion();
  state.selected = choice;
  state.answers[q.id] = choice;
  render();
}

function revealAnswer() {
  const q = currentQuestion();
  state.selected = q.answer;
  state.answers[q.id] = -1;
  render();
}

function nextQuestion() {
  if (state.index + 1 === state.quiz.length) {
    state.finished = true;
  } else {
    state.index += 1;
    state.selected = null;
  }
  render();
}

function setMode(mode) {
  state.mode = mode;
  state.flipped = false;
  render();
}

function renderControls() {
  $("domain").innerHTML = domains.map((domain) => `<option value="${domain}">${domain}</option>`).join("");
  $("domain").value = state.domain;
  $("bankCount").textContent = questions.length;
  document.querySelectorAll(".size").forEach((button) => button.classList.toggle("active", Number(button.dataset.size) === state.size));
  $("quizMode").classList.toggle("active", state.mode === "quiz");
  $("reviewMode").classList.toggle("active", state.mode === "review");
  $("missedOnly").checked = state.missedOnly;
  const count = counts();
  $("correctCount").textContent = count.correct;
  $("missedCount").textContent = count.missed;
}

function renderQuiz() {
  const q = currentQuestion();
  $("quizView").hidden = state.finished || state.mode !== "quiz";
  $("finishView").hidden = !state.finished || state.mode !== "quiz";
  $("reviewView").hidden = state.mode !== "review";
  $("domainLabel").textContent = q.domain;
  $("counter").textContent = `${Math.min(state.index + 1, state.quiz.length)} / ${state.quiz.length}`;
  $("progressFill").style.width = `${Math.round(((state.index + (state.selected !== null ? 1 : 0)) / state.quiz.length) * 100)}%`;

  if (state.finished) {
    const count = counts();
    $("score").textContent = `${count.correct}/${state.quiz.length}`;
    $("scoreNote").textContent = count.correct === state.quiz.length
      ? "Clean run. The terms are starting to stick."
      : "The missed terms are ready as a focused drill.";
    return;
  }

  $("term").textContent = q.term;
  $("question").textContent = q.prompt;
  $("answers").innerHTML = "";
  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    if (state.selected !== null && index === q.answer) button.classList.add("correct");
    if (state.selected === index && index !== q.answer) button.classList.add("wrong");
    button.type = "button";
    button.innerHTML = `<span>${option}</span>${state.selected !== null && index === q.answer ? "<strong>Correct</strong>" : ""}${state.selected === index && index !== q.answer ? "<strong>Missed</strong>" : ""}`;
    button.addEventListener("click", () => answerQuestion(index));
    $("answers").appendChild(button);
  });

  $("explanation").hidden = state.selected === null;
  if (state.selected !== null) {
    $("explanation").innerHTML = `<strong>${state.selected === q.answer ? "Nice." : "Not quite."}</strong><span>${q.why}</span>`;
  }
  $("nextQuestion").disabled = state.selected === null;
  $("nextQuestion").textContent = state.index + 1 === state.quiz.length ? "Finish" : "Next";
}

function renderReview() {
  if (state.mode !== "review") return;
  const deck = filteredQuestions().length ? filteredQuestions() : questions;
  const q = deck[state.index % deck.length];
  $("domainLabel").textContent = q.domain;
  $("counter").textContent = `${(state.index % deck.length) + 1} / ${deck.length}`;
  $("progressFill").style.width = `${Math.round((((state.index % deck.length) + 1) / deck.length) * 100)}%`;
  $("reviewTerm").textContent = q.term;
  $("reviewText").textContent = state.flipped ? q.why : q.prompt;
  $("flashcard").classList.toggle("flipped", state.flipped);
}

function render() {
  renderControls();
  renderQuiz();
  renderReview();
}

$("domain").addEventListener("change", (event) => {
  state.domain = event.target.value;
  state.missedOnly = false;
  startQuiz();
});

document.querySelectorAll(".size").forEach((button) => {
  button.addEventListener("click", () => {
    state.size = Number(button.dataset.size);
    startQuiz();
  });
});

$("missedOnly").addEventListener("change", (event) => {
  state.missedOnly = event.target.checked;
  startQuiz();
});

$("newQuiz").addEventListener("click", startQuiz);
$("showAnswer").addEventListener("click", revealAnswer);
$("nextQuestion").addEventListener("click", nextQuestion);
$("quizMode").addEventListener("click", () => setMode("quiz"));
$("reviewMode").addEventListener("click", () => setMode("review"));
$("retryMixed").addEventListener("click", () => {
  state.missedOnly = false;
  startQuiz();
});
$("drillMisses").addEventListener("click", () => {
  state.missedOnly = true;
  startQuiz();
});
$("flashcard").addEventListener("click", () => {
  state.flipped = !state.flipped;
  render();
});
$("prevCard").addEventListener("click", () => {
  state.index = Math.max(0, state.index - 1);
  state.flipped = false;
  render();
});
$("nextCard").addEventListener("click", () => {
  state.index += 1;
  state.flipped = false;
  render();
});

render();
