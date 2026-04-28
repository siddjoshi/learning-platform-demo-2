import { Course } from '../../types/course';

export const codeReviewCourse: Course = {
  id: 'code-review',
  title: 'AI-Powered Code Review',
  description:
    'Learn how to leverage GitHub Copilot for automated code review and quality assurance. ' +
    'From requesting AI-powered reviews on pull requests to setting up agentic review loops, ' +
    'managing review sessions in the Agents tab, and scaling enterprise workflows — this course ' +
    'covers everything you need to ship higher-quality code faster with Copilot as your review partner.',
  icon: '🔍',
  difficulty: 'Intermediate',
  duration: '35 min',
  tags: ['code-review', 'pull-requests', 'automation', 'quality'],
  lessons: [
    // ── Lesson 1 ────────────────────────────────────────────────
    {
      id: 'copilot-code-review-basics',
      title: 'Copilot Code Review Basics',
      description:
        'Requesting reviews, understanding suggestions, and working with inline comments.',
      duration: '8 min',
      steps: [
        {
          id: 'intro-to-ai-code-review',
          title: 'Introduction to AI Code Review',
          content: `GitHub Copilot code review brings AI-powered analysis directly into your pull request workflow. Instead of waiting for a human reviewer to become available, you can request an immediate review from Copilot that analyzes your changes for bugs, security issues, performance problems, and style inconsistencies.

Copilot reviews are not a replacement for human reviewers — they are a force multiplier. By catching common issues before a human ever looks at the PR, Copilot dramatically reduces review round-trips and lets your teammates focus on architecture, design, and business-logic concerns that require human judgment.

Under the hood, Copilot analyzes the diff of your pull request, considers the surrounding context of each changed file, and produces targeted comments on specific lines. These comments appear as regular review comments in the GitHub UI, making them easy to act on, dismiss, or discuss just like any other review feedback.`,
          code: {
            language: 'typescript',
            snippet: `// Example: A function Copilot might flag during review
function fetchUser(id: string) {
  // ⚠️ Copilot suggestion: "Consider validating the id
  //    parameter before making the network request to
  //    avoid unnecessary API calls with invalid input."
  return fetch(\`/api/users/\${id}\`).then(r => r.json());
}

// After applying the suggestion:
function fetchUser(id: string) {
  if (!id || typeof id !== 'string') {
    throw new Error('A valid user id is required');
  }
  return fetch(\`/api/users/\${id}\`).then(r => r.json());
}`,
          },
        },
        {
          id: 'requesting-a-copilot-review',
          title: 'Requesting a Copilot Review on a PR',
          content: `You can request a Copilot code review in two ways: through the GitHub web UI or via the GitHub CLI. Both methods add Copilot as a reviewer on your pull request, and the review comments appear inline just like those from a human reviewer.

In the GitHub UI, open your pull request and click the "Reviewers" gear icon in the sidebar. You will see "Copilot" listed as an available reviewer. Select it and Copilot will begin analyzing your changes. The review typically completes within a minute, depending on the size of the diff.

From the command line, the GitHub CLI provides a streamlined experience. After pushing your branch and creating a PR, a single command adds Copilot as a reviewer. This is especially useful in scripted workflows or when you prefer to stay in the terminal.`,
          code: {
            language: 'bash',
            snippet: `# Create a pull request and request a Copilot review in one flow
gh pr create --title "Add input validation" --body "Adds validation to user endpoints"

# Request Copilot as a reviewer on an existing PR
gh pr edit --add-reviewer "copilot" 

# Check the status of reviews on your PR
gh pr view --json reviews --jq '.reviews[] | {author: .author.login, state: .state}'`,
          },
          exercise: {
            prompt:
              'Create a new branch, make a small change (e.g., add a utility function), push it, and open a PR with Copilot as a reviewer using the GitHub CLI.',
            hint: 'Use `gh pr create` followed by `gh pr edit --add-reviewer "copilot"` to add Copilot as a reviewer.',
          },
        },
        {
          id: 'understanding-review-suggestions',
          title: 'Understanding Review Suggestions',
          content: `Copilot review comments fall into several categories: bug detection, security warnings, performance suggestions, and code-quality improvements. Each comment is attached to a specific line or range of lines in your diff and includes an explanation of why the change is recommended.

Some suggestions include a concrete code fix that you can apply with a single click using the "Apply suggestion" button on GitHub. Others are advisory — they explain a concern and leave the implementation decision to you. Learning to distinguish between actionable fixes and advisory guidance will help you triage reviews efficiently.

Below is an example of a common suggestion Copilot makes when it detects unhandled promise rejections. Notice how the review comment includes both the reasoning and a proposed fix.`,
          code: {
            language: 'typescript',
            snippet: `// ❌ Before — Copilot flags: "Unhandled promise rejection.
//    If the fetch fails, the error is silently swallowed."
async function loadConfig() {
  const res = await fetch('/api/config');
  const data = await res.json();
  return data;
}

// ✅ After — Applying the Copilot suggestion
async function loadConfig() {
  const res = await fetch('/api/config');
  if (!res.ok) {
    throw new Error(\`Config fetch failed: \${res.status} \${res.statusText}\`);
  }
  const data = await res.json();
  return data;
}`,
          },
        },
        {
          id: 'accepting-and-dismissing-suggestions',
          title: 'Accepting and Dismissing Suggestions',
          content: `When Copilot leaves a review comment, you have several options. If the suggestion includes a code change, you can click "Apply suggestion" to commit the fix directly from the GitHub UI — no need to switch back to your editor. You can also batch multiple suggestions and apply them as a single commit.

If a suggestion is not relevant or you disagree with the recommendation, you can dismiss it by resolving the conversation or leaving a reply explaining why you chose a different approach. Dismissed suggestions help Copilot learn the patterns your team prefers, especially when combined with custom coding guidelines configured at the repository or organization level.

It is good practice to respond to every Copilot comment, even if only to acknowledge it. This creates a clear audit trail and helps teammates who review the PR later understand what was considered and why certain suggestions were accepted or dismissed.`,
          code: {
            language: 'json',
            snippet: `// Example: Batch-applying suggestions via the GitHub API
// POST /repos/{owner}/{repo}/pulls/{pull_number}/reviews/{review_id}/apply
{
  "suggestions": [
    { "suggestion_id": 101, "apply": true },
    { "suggestion_id": 102, "apply": true },
    { "suggestion_id": 103, "apply": false, "reason": "Intentional design choice" }
  ]
}`,
          },
          exercise: {
            prompt:
              'Open one of your existing pull requests that has Copilot review comments. Practice applying one suggestion and dismissing another with a clear explanation.',
            hint: 'Look for the "Apply suggestion" button on comments that include code changes. For dismissals, click "Resolve conversation" and add a brief note.',
          },
        },
      ],
    },

    // ── Lesson 2 ────────────────────────────────────────────────
    {
      id: 'agentic-review-loop',
      title: 'Agentic Review Loop',
      description:
        'Auto-review → fix → re-review cycle and integration with the coding agent.',
      duration: '10 min',
      steps: [
        {
          id: 'what-is-the-agentic-review-loop',
          title: 'What Is the Agentic Review Loop?',
          content: `The agentic review loop is a workflow where Copilot automatically reviews a pull request, the coding agent applies the suggested fixes, and Copilot re-reviews the updated code — all without manual intervention. This creates a tight feedback cycle that can resolve many common issues autonomously.

Think of it as a conversation between two AI capabilities: the reviewer finds problems and the coding agent fixes them. Each iteration of the loop reduces the number of open comments until the PR is clean or only human-judgment items remain.

This pattern is especially powerful for large PRs or repositories with strict quality gates. Instead of a developer manually addressing dozens of review comments, the agentic loop handles mechanical fixes (missing error handling, type mismatches, style violations) automatically, leaving the developer free to focus on the comments that require creative decisions.`,
          code: {
            language: 'text',
            snippet: `Agentic Review Loop — Flow Diagram

  ┌──────────────┐
  │  PR Created   │
  └──────┬───────┘
         ▼
  ┌──────────────┐
  │ Copilot       │◄──────────────────┐
  │ Reviews PR    │                   │
  └──────┬───────┘                   │
         ▼                           │
  ┌──────────────┐                   │
  │ Comments      │── No comments ──► PR Approved
  │ Found?        │
  └──────┬───────┘
         ▼ Yes
  ┌──────────────┐
  │ Coding Agent  │
  │ Applies Fixes │
  └──────┬───────┘
         ▼
  ┌──────────────┐
  │ New Commit    │───────────────────┘
  │ Pushed        │
  └──────────────┘`,
          },
        },
        {
          id: 'setting-up-auto-review-workflows',
          title: 'Setting Up Auto-Review Workflows',
          content: `To enable the agentic review loop, you configure your repository so that Copilot is automatically requested as a reviewer on every pull request. This can be done through GitHub branch protection rules, CODEOWNERS files, or GitHub Actions workflows.

The simplest approach is adding Copilot to your CODEOWNERS file for the paths you want auto-reviewed. For more granular control, a GitHub Actions workflow can conditionally request Copilot based on the files changed, the PR author, or the target branch.

Below is an example workflow that automatically requests a Copilot review whenever a PR targets the main branch. The workflow waits for the review to complete and then assigns the coding agent to address any findings.`,
          code: {
            language: 'yaml',
            snippet: `# .github/workflows/copilot-auto-review.yml
name: Copilot Auto-Review

on:
  pull_request:
    branches: [main]
    types: [opened, synchronize]

jobs:
  request-review:
    runs-on: ubuntu-latest
    permissions:
      pull-requests: write
    steps:
      - name: Request Copilot review
        uses: actions/github-script@v7
        with:
          script: |
            await github.rest.pulls.requestReviewers({
              owner: context.repo.owner,
              repo: context.repo.repo,
              pull_number: context.payload.pull_request.number,
              reviewers: ['copilot']
            });
            console.log('Copilot review requested');`,
          },
          exercise: {
            prompt:
              'Create a GitHub Actions workflow file that automatically requests a Copilot review on pull requests targeting your default branch.',
            hint: 'Use the `pull_request` event with `types: [opened, synchronize]` and the `actions/github-script` action to call the request reviewers API.',
          },
        },
        {
          id: 'fix-and-resubmit-cycle',
          title: 'The Fix-and-Resubmit Cycle',
          content: `Once Copilot posts its review comments, the coding agent can pick them up and generate fixes. Each fix is committed to the PR branch, which triggers a new review cycle. This loop continues until Copilot finds no further issues or a configurable iteration limit is reached.

In practice, most PRs converge within two to three iterations. The first pass catches the bulk of issues, the second pass addresses anything introduced by the fixes themselves, and the third pass is typically clean. Setting a maximum iteration count (usually 3–5) prevents infinite loops in edge cases.

You can monitor the loop progress in the pull request timeline, where each review and subsequent fix commit is visible. This transparency makes it easy to audit what changed and why.`,
          code: {
            language: 'typescript',
            snippet: `// Conceptual example: orchestrating the review-fix loop
interface ReviewLoopConfig {
  maxIterations: number;
  autoApplyFixCategories: string[];
  requireHumanApprovalFor: string[];
}

const defaultConfig: ReviewLoopConfig = {
  maxIterations: 3,
  autoApplyFixCategories: [
    'error-handling',
    'type-safety',
    'null-checks',
    'unused-imports',
  ],
  requireHumanApprovalFor: [
    'architecture-change',
    'api-contract-change',
    'security-sensitive',
  ],
};

// The loop runs automatically:
// 1. Copilot reviews the PR
// 2. Coding agent filters comments by category
// 3. Auto-fixable comments are resolved in a new commit
// 4. Steps 1-3 repeat until maxIterations or no new comments`,
          },
        },
        {
          id: 'integrating-review-with-coding-agent',
          title: 'Integrating Review with the Coding Agent',
          content: `The coding agent and the code review feature work together seamlessly. When the coding agent opens a pull request after completing a task, Copilot can automatically review it. If the review surfaces issues, the coding agent can be assigned to resolve them — creating an end-to-end autonomous development cycle.

To set this up, you assign the coding agent to address Copilot review comments directly from the PR. The agent reads the review feedback, understands the context of each comment, and generates targeted fixes. This is more precise than a blanket re-generation because the agent focuses only on the flagged lines.

This integration is particularly valuable for repositories that receive many PRs from the coding agent (for example, when using Copilot to triage and fix GitHub Issues). The review step acts as an automated quality gate that catches regressions before they reach human reviewers.`,
          code: {
            language: 'bash',
            snippet: `# Assign the coding agent to fix review comments on a PR
# After Copilot has reviewed PR #42:
gh pr comment 42 --body "@github-copilot fix the review comments"

# You can also scope the agent to specific comment categories:
gh pr comment 42 --body "@github-copilot address the error-handling suggestions from the review"

# Check the agent's progress
gh pr view 42 --json comments --jq '.comments[-1].body'`,
          },
          exercise: {
            prompt:
              'After receiving a Copilot review on a PR, use the GitHub CLI or the UI to ask the coding agent to fix the review findings. Observe the commit that the agent creates.',
            hint: 'Comment on the PR with `@github-copilot fix the review comments` and watch the PR timeline for the agent\'s commit.',
          },
        },
      ],
    },

    // ── Lesson 3 ────────────────────────────────────────────────
    {
      id: 'the-agents-tab',
      title: 'The Agents Tab',
      description:
        'Managing reviews, logs, and session tracking in the GitHub UI.',
      duration: '8 min',
      steps: [
        {
          id: 'navigating-the-agents-tab',
          title: 'Navigating the Agents Tab',
          content: `The Agents tab in your GitHub repository provides a centralized view of all Copilot agent activity, including code reviews. You can find it in the repository navigation bar alongside tabs like Code, Issues, and Pull Requests.

Inside the Agents tab, you will see a list of active and recent agent sessions. Each session shows its type (code review, coding task, etc.), status (running, completed, failed), the associated pull request or issue, and timestamps. You can filter sessions by type, status, or date range to quickly find what you are looking for.

Clicking on a session opens a detailed view with the full conversation log, files touched, commits created, and any review comments generated. This is your primary tool for understanding what the agent did and why it made specific decisions.`,
          code: {
            language: 'bash',
            snippet: `# List recent Copilot agent sessions for a repository
gh api repos/{owner}/{repo}/copilot/sessions \\
  --jq '.sessions[] | {id: .id, type: .type, status: .status, pr: .pull_request_number}'

# Example output:
# { "id": "sess_abc123", "type": "code_review", "status": "completed", "pr": 42 }
# { "id": "sess_def456", "type": "coding_task", "status": "running",   "pr": 45 }
# { "id": "sess_ghi789", "type": "code_review", "status": "failed",    "pr": 43 }`,
          },
        },
        {
          id: 'understanding-session-logs',
          title: 'Understanding Session Logs',
          content: `Each agent session in the Agents tab has a detailed log that shows the step-by-step reasoning and actions the agent took. For code review sessions, this includes which files were analyzed, what patterns were detected, and how each review comment was formulated.

The session log is structured as a timeline of events. You will see entries like "Analyzing file src/auth.ts", "Detected potential null reference on line 47", and "Posted review comment". This level of detail is invaluable for understanding false positives or learning why Copilot flagged a particular pattern.

You can also see token usage and timing information for each step, which helps you understand the cost and performance of agent activity. If a review is taking longer than expected, the logs will show you which files or patterns are consuming the most analysis time.`,
          code: {
            language: 'json',
            snippet: `{
  "session_id": "sess_abc123",
  "type": "code_review",
  "pull_request": 42,
  "events": [
    {
      "timestamp": "2025-01-15T10:30:00Z",
      "action": "started",
      "detail": "Analyzing 12 changed files across 3 commits"
    },
    {
      "timestamp": "2025-01-15T10:30:05Z",
      "action": "file_analysis",
      "detail": "src/api/users.ts — 4 issues detected"
    },
    {
      "timestamp": "2025-01-15T10:30:08Z",
      "action": "comment_posted",
      "detail": "Line 47: Potential null dereference on user.email"
    },
    {
      "timestamp": "2025-01-15T10:30:15Z",
      "action": "completed",
      "detail": "Review complete — 7 comments posted"
    }
  ]
}`,
          },
          exercise: {
            prompt:
              'Open the Agents tab in one of your repositories and find a completed code review session. Examine the session log and identify which file had the most review comments.',
            hint: 'Navigate to the repository on GitHub, click the Agents tab, filter by "code_review" type, and click into a completed session to see the event timeline.',
          },
        },
        {
          id: 'managing-active-review-sessions',
          title: 'Managing Active Review Sessions',
          content: `Active review sessions can be monitored and managed directly from the Agents tab. If a review is in progress, you will see a real-time status indicator showing the current file being analyzed and the number of comments generated so far.

You can cancel an in-progress review if it is no longer needed — for example, if you have pushed new commits that make the current review obsolete. Canceling a review stops the analysis immediately and marks the session as canceled in the log. Any comments already posted remain on the PR unless you manually remove them.

For repositories with high PR volume, you may see multiple review sessions running concurrently. The Agents tab shows all active sessions and lets you prioritize or cancel them as needed. This is especially useful for teams that want to ensure critical PRs are reviewed first.`,
          code: {
            language: 'bash',
            snippet: `# View all active agent sessions
gh api repos/{owner}/{repo}/copilot/sessions \\
  --jq '.sessions[] | select(.status == "running") | {id: .id, pr: .pull_request_number}'

# Cancel a running review session
gh api repos/{owner}/{repo}/copilot/sessions/sess_abc123 \\
  --method PATCH --field status=cancelled

# Re-request a review after pushing new changes
gh pr edit 42 --add-reviewer "copilot"`,
          },
        },
        {
          id: 'debugging-failed-reviews',
          title: 'Debugging Failed Reviews',
          content: `Occasionally, a Copilot review session may fail. Common causes include very large diffs that exceed analysis limits, files in unsupported languages, repository permission issues, or transient service errors. The Agents tab provides detailed error information for every failed session.

When you encounter a failed review, open the session log and look for the last successful event before the failure. The error event will include a reason code and a human-readable message. For example, you might see "DIFF_TOO_LARGE — The pull request diff exceeds the maximum analyzable size of 10,000 lines" or "PERMISSION_DENIED — Copilot does not have access to the repository."

To resolve most failures, try breaking large PRs into smaller ones, ensuring Copilot is enabled for the repository in your organization settings, or simply re-requesting the review for transient errors. If failures persist, the session logs provide the information your GitHub support team needs to investigate.`,
          code: {
            language: 'json',
            snippet: `{
  "session_id": "sess_ghi789",
  "status": "failed",
  "error": {
    "code": "DIFF_TOO_LARGE",
    "message": "The pull request diff exceeds the maximum analyzable size.",
    "detail": "Diff contains 12,450 changed lines across 87 files. Maximum is 10,000 lines.",
    "suggestion": "Split this PR into smaller, focused pull requests for better review coverage."
  },
  "partial_results": {
    "files_analyzed": 34,
    "comments_posted": 12,
    "files_skipped": 53
  }
}`,
          },
          exercise: {
            prompt:
              'Find a failed review session in the Agents tab (or simulate one by creating a very large PR). Read the error details and identify the root cause. Write down the steps you would take to resolve it.',
            hint: 'Check the error code in the session log. For DIFF_TOO_LARGE, consider splitting the PR. For PERMISSION_DENIED, verify Copilot is enabled in the repository settings.',
          },
        },
      ],
    },

    // ── Lesson 4 ────────────────────────────────────────────────
    {
      id: 'enterprise-code-review-workflows',
      title: 'Enterprise Code Review Workflows',
      description:
        'Org policies, custom review rules, audit trails, and scaling across teams.',
      duration: '9 min',
      steps: [
        {
          id: 'setting-org-wide-review-policies',
          title: 'Setting Org-Wide Review Policies',
          content: `Enterprise organizations can configure Copilot code review policies that apply across all repositories. These policies define when Copilot reviews are required, which types of issues should block a merge, and how review results integrate with branch protection rules.

Organization-level policies are managed through the GitHub organization settings under the Copilot section. You can require Copilot review for all PRs targeting protected branches, set severity thresholds (e.g., block merges on high-severity findings), and configure which review categories are enabled.

These policies cascade from the organization to individual repositories but can be customized at the repository level when needed. For example, an organization might require Copilot review on all repos but allow individual teams to add stricter rules for security-critical repositories.`,
          code: {
            language: 'yaml',
            snippet: `# .github/copilot-review-policy.yml
# Organization-level Copilot review configuration

review_policy:
  required: true
  trigger:
    branches: ["main", "release/*"]
    events: ["pull_request.opened", "pull_request.synchronize"]

  severity_thresholds:
    block_merge:
      - critical
      - high
    warn_only:
      - medium
      - low

  categories:
    enabled:
      - security
      - bug-detection
      - error-handling
      - type-safety
      - performance
    disabled:
      - style  # Handled by separate linters

  exceptions:
    skip_for_authors: ["dependabot[bot]", "renovate[bot]"]
    skip_for_paths: ["docs/**", "*.md"]`,
          },
          exercise: {
            prompt:
              'Draft a Copilot review policy YAML for your organization that requires review on PRs to main, blocks merges on critical and high severity issues, and skips review for documentation-only changes.',
            hint: 'Use the `severity_thresholds.block_merge` field for critical/high and `exceptions.skip_for_paths` to exclude `docs/**` and `*.md` paths.',
          },
        },
        {
          id: 'custom-review-rules-and-coding-guidelines',
          title: 'Custom Review Rules and Coding Guidelines',
          content: `Copilot code review can be customized with repository-specific coding guidelines that teach the reviewer your team's conventions. These guidelines are defined in a natural-language document that Copilot reads before analyzing each PR, allowing it to enforce project-specific patterns beyond generic best practices.

You create a coding guidelines file in your repository (typically at \`.github/copilot-coding-guidelines.md\`) and describe your team's conventions in plain English. For example, you might specify that all API handlers must validate input with Zod schemas, that database queries should use parameterized statements, or that React components should use named exports.

Copilot incorporates these guidelines into its review analysis, flagging violations just like it flags bugs or security issues. This makes the review process consistent across all team members and ensures institutional knowledge is captured in a machine-readable format rather than relying on tribal knowledge.`,
          code: {
            language: 'markdown',
            snippet: `<!-- .github/copilot-coding-guidelines.md -->
# Coding Guidelines for Copilot Review

## API Handlers
- All API route handlers MUST validate input using Zod schemas
- Return consistent error responses using the ApiError class
- Always include request ID in error logs

## Database Access
- Use parameterized queries exclusively — never interpolate user input
- All database calls must go through the repository layer, not directly from handlers
- Wrap multi-step operations in transactions

## React Components
- Use named exports (not default exports)
- Co-locate component tests in a __tests__ directory
- Prefer composition over prop drilling — use context for deeply shared state

## Error Handling
- Never swallow errors silently — always log or rethrow
- Use typed error classes from src/errors/ instead of generic Error
- Include actionable context in error messages`,
          },
        },
        {
          id: 'audit-trails-and-compliance',
          title: 'Audit Trails and Compliance',
          content: `For regulated industries and enterprise compliance requirements, Copilot code review provides a complete audit trail of every review interaction. Every comment posted, suggestion applied, and dismissal recorded is stored as part of the pull request history and is accessible through the GitHub API.

The audit trail includes who requested the review, when it was completed, what findings were reported, and how each finding was resolved. This information is invaluable for SOC 2, ISO 27001, and other compliance frameworks that require evidence of code review processes.

Organizations can export review data for external audit systems using the GitHub API or third-party integrations. The structured format of Copilot review data makes it straightforward to generate compliance reports showing review coverage, mean time to resolve findings, and trending quality metrics across the organization.`,
          code: {
            language: 'typescript',
            snippet: `// Example: Fetching audit data for compliance reports
interface ReviewAuditEntry {
  pullRequest: number;
  reviewSessionId: string;
  requestedBy: string;
  requestedAt: string;
  completedAt: string;
  findingsCount: number;
  resolvedCount: number;
  dismissedCount: number;
  resolutionDetails: {
    findingId: string;
    severity: 'critical' | 'high' | 'medium' | 'low';
    resolution: 'applied' | 'dismissed' | 'manual-fix';
    resolvedBy: string;
    resolvedAt: string;
    justification?: string;
  }[];
}

// Query the API for audit entries in a date range
async function getReviewAuditLog(
  owner: string,
  repo: string,
  since: string,
  until: string
): Promise<ReviewAuditEntry[]> {
  const response = await fetch(
    \`https://api.github.com/repos/\${owner}/\${repo}/copilot/reviews?\` +
    \`since=\${since}&until=\${until}\`,
    { headers: { Authorization: \`Bearer \${process.env.GITHUB_TOKEN}\` } }
  );
  return response.json();
}`,
          },
          exercise: {
            prompt:
              'Write a script (using the GitHub CLI or API) that fetches all Copilot review sessions for a repository in the last 30 days and outputs a summary showing the total number of findings, how many were resolved, and how many were dismissed.',
            hint: 'Use `gh api` to query the review sessions endpoint with a date filter, then use `jq` to aggregate the findings counts.',
          },
        },
        {
          id: 'scaling-code-review-across-teams',
          title: 'Scaling Code Review Across Teams',
          content: `As your organization grows, manually managing code review becomes a bottleneck. Copilot code review scales horizontally — it can review hundreds of PRs concurrently without the queue delays that human reviewers experience. This makes it an essential tool for organizations with many teams and repositories.

To scale effectively, establish a tiered review strategy. Use Copilot as the first reviewer on every PR to catch mechanical issues immediately. Route PRs to human reviewers only after the Copilot review passes, and use CODEOWNERS to assign domain experts for the human review step. This dramatically reduces the load on senior engineers while maintaining high review quality.

Metrics are critical for scaling. Track Copilot review coverage (percentage of PRs reviewed), mean time to first review, false-positive rates, and developer satisfaction scores. These metrics help you tune your review policies, adjust severity thresholds, and demonstrate the ROI of AI-assisted review to leadership.`,
          code: {
            language: 'yaml',
            snippet: `# .github/CODEOWNERS — Tiered review strategy
# Copilot reviews everything first (configured via repo settings)
# Human reviewers are assigned by domain:

# Frontend team owns UI components
/src/components/**    @org/frontend-team
/src/styles/**        @org/frontend-team

# Backend team owns API and database layers
/src/api/**           @org/backend-team
/src/database/**      @org/backend-team

# Security team must approve auth and crypto changes
/src/auth/**          @org/security-team
/src/crypto/**        @org/security-team

# Platform team owns infrastructure and CI/CD
/.github/**           @org/platform-team
/infrastructure/**    @org/platform-team
/Dockerfile           @org/platform-team`,
          },
        },
      ],
    },
  ],
};
