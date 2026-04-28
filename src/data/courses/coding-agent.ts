import { Course } from '../../types/course';

export const codingAgentCourse: Course = {
  id: 'coding-agent',
  title: 'The Copilot Coding Agent',
  description:
    'Learn how the Copilot Coding Agent autonomously works on GitHub issues, generates pull requests, handles self-review, and integrates into your development workflow. Master issue assignment, PR review, model selection, and session management.',
  icon: '⚡',
  difficulty: 'Intermediate',
  duration: '50 min',
  tags: ['coding-agent', 'issues', 'pull-requests', 'automation'],
  lessons: [
    {
      id: 'what-is-coding-agent',
      title: 'The Copilot Coding Agent',
      description:
        'Understand what the Copilot Coding Agent is, how to assign issues to it, and how it executes tasks in the background.',
      duration: '10 min',
      steps: [
        {
          id: 'coding-agent-overview',
          title: 'What is the Copilot Coding Agent?',
          content:
            'The Copilot Coding Agent is a cloud-based autonomous coding system that can be assigned GitHub issues and will work on them independently in the background. Unlike Agent Mode in VS Code which runs locally and requires your editor to be open, the Coding Agent runs on GitHub infrastructure and can work while you are away from your computer.\n\nWhen you assign an issue to the Coding Agent, it spins up a cloud development environment, reads the issue description, analyzes the codebase, creates a plan, implements the changes, runs tests, and opens a pull request — all without human intervention. You come back to find a ready-to-review PR that addresses the issue.\n\nThe Coding Agent is designed for well-defined tasks that have clear acceptance criteria. Bug fixes with reproduction steps, feature implementations with specifications, refactoring tasks with clear goals, and documentation updates are all excellent candidates. The agent works best when the issue description provides enough context for it to understand exactly what needs to be done.',
        },
        {
          id: 'assigning-issues',
          title: 'How to Assign Issues to the Agent',
          content:
            'There are several ways to assign an issue to the Copilot Coding Agent. The simplest is to go to any GitHub issue in a repository where Copilot is enabled and assign it to "Copilot" as you would assign it to any other team member. You can also mention @copilot in an issue comment to ask it to work on the issue.\n\nWhen writing issues for the Coding Agent, be specific about what needs to change. Include the expected behavior, the current behavior (for bugs), file paths if known, and any constraints. The more detailed the issue, the better the agent output. Think of writing an issue for the agent the same way you would write a ticket for a new team member who does not yet know the codebase intimately.\n\nYou can also trigger the agent from the GitHub UI by clicking the "Code with Copilot" button on an issue page. This opens a session where you can provide additional context or instructions beyond what is in the issue description.',
          code: {
            language: 'markdown',
            snippet:
              '# Example Issue: Well-structured for the Coding Agent\n\n## Title: Add rate limiting to POST /api/users endpoint\n\n## Description\nThe POST /api/users endpoint currently has no rate limiting,\nwhich could allow abuse. Add rate limiting middleware.\n\n## Requirements\n- Limit to 10 requests per minute per IP address\n- Return 429 Too Many Requests when limit exceeded\n- Add X-RateLimit-Remaining and X-RateLimit-Reset headers\n- Use the existing Redis client from src/lib/redis.ts\n\n## Files likely involved\n- src/routes/users.ts\n- src/middleware/ (new file for rate limiter)\n- src/routes/__tests__/users.test.ts\n\n## Acceptance criteria\n- All existing tests still pass\n- New tests verify rate limiting behavior\n- Rate limit info included in response headers',
          },
          exercise: {
            prompt:
              'Write a GitHub issue that is well-structured for the Copilot Coding Agent. Choose a task like "Add input validation to the signup form" or "Create a health check endpoint." Include clear requirements, involved files, and acceptance criteria.',
            hint: 'Follow the template: Title, Description, Requirements (bullet list), Files involved, and Acceptance criteria. The more specific, the better the agent will perform.',
          },
        },
        {
          id: 'background-execution',
          title: 'How Background Execution Works',
          content:
            'When the Coding Agent picks up an issue, it provisions a cloud-based development environment that mirrors your repository. This environment includes the full codebase, dependencies, and any build tools defined in your project. The agent runs in this isolated environment, so its work does not affect your local setup or other developers.\n\nThe agent execution process follows a structured workflow. First, it reads the issue and any referenced files or previous comments for context. Then it creates a plan, which you can see in the issue comments. Next, it implements the changes, running tests and linting after each significant modification. Finally, it opens a pull request with a detailed description of what it changed and why.\n\nYou can customize the agent environment by creating a .github/copilot-setup-steps.yml file in your repository. This file defines setup commands that run before the agent starts working — installing dependencies, setting up databases, configuring environment variables, or any other initialization your project requires.',
          code: {
            language: 'yaml',
            snippet:
              '# .github/copilot-setup-steps.yml\n# Customize the agent\'s development environment\nsteps:\n  - name: Install dependencies\n    run: npm ci\n\n  - name: Set up test database\n    run: |\n      cp .env.example .env.test\n      npm run db:migrate:test\n\n  - name: Build shared packages\n    run: npm run build:shared\n\n  - name: Verify setup\n    run: npm test -- --run --reporter=dot',
          },
        },
      ],
    },
    {
      id: 'issue-to-pr',
      title: 'From Issue to Pull Request',
      description:
        'Follow the complete workflow from creating an issue to reviewing the agent-generated pull request.',
      duration: '10 min',
      steps: [
        {
          id: 'create-issue',
          title: 'Step 1: Create a Well-Defined Issue',
          content:
            'The journey begins with creating a GitHub issue that clearly describes the task. The quality of the issue directly determines the quality of the agent output. Write the issue as if you were handing it to a contractor who has access to your codebase but has never worked on it before.\n\nInclude specific details: what files need to change, what the expected behavior is, what patterns to follow, and what tests should verify. If there are related issues or pull requests, reference them. If there is a design document or specification, link to it. Every piece of context you provide reduces the chance of the agent misunderstanding the task.\n\nAvoid ambiguous requirements. Instead of "improve error handling," say "Replace all try/catch blocks in src/services/payment.ts with the Result monad pattern used in src/services/order.ts. Ensure all callers are updated to handle the Result type." This level of specificity leads to much better agent output.',
          code: {
            language: 'bash',
            snippet:
              '# Create an issue using the GitHub CLI\ngh issue create \\\n  --title "Add pagination to GET /api/tasks endpoint" \\\n  --body "## Description\nThe GET /api/tasks endpoint currently returns all tasks.\nAdd cursor-based pagination.\n\n## Requirements\n- Accept \'cursor\' and \'limit\' query parameters\n- Default limit: 20, max limit: 100\n- Return nextCursor in response for next page\n- Return totalCount in response metadata\n\n## Files\n- src/routes/tasks.ts\n- src/services/taskService.ts\n- src/routes/__tests__/tasks.test.ts" \\\n  --assignee @copilot',
          },
        },
        {
          id: 'assign-copilot',
          title: 'Step 2: Assign the Issue to Copilot',
          content:
            'Once the issue is created, assign it to Copilot. You can do this through the GitHub web UI by clicking the "Assignees" section on the issue page and selecting Copilot from the list. Alternatively, use the GitHub CLI or mention @copilot in a comment.\n\nAfter assignment, the Coding Agent begins processing. You will see a comment appear on the issue indicating that Copilot has started working. This comment often includes an initial plan outlining the steps the agent intends to take. Review this plan — if something looks off, you can comment on the issue to redirect the agent before it writes code.\n\nThe agent typically takes a few minutes to complete its work, depending on the complexity of the task. Simple tasks like adding a utility function might finish in two to three minutes. More complex tasks involving multiple files, test suites, and refactoring can take five to ten minutes. You do not need to wait — the agent works asynchronously and will notify you when the PR is ready.',
          code: {
            language: 'bash',
            snippet:
              '# Assign an existing issue to Copilot using the CLI\ngh issue edit 42 --add-assignee @copilot\n\n# Or trigger Copilot by commenting on the issue\ngh issue comment 42 --body "@copilot please work on this issue"\n\n# Check the status of the agent\'s work\ngh issue view 42 --comments',
          },
          exercise: {
            prompt:
              'Create a test issue in a repository you own and assign it to Copilot. The issue should request a small, well-defined change such as adding a new utility function with tests. Watch the agent work and review the resulting PR.',
            hint: 'Start with a simple task like "Create a src/utils/stringHelpers.ts module with capitalize, truncate, and slugify functions. Include unit tests." Simple tasks help you learn the workflow before trying complex ones.',
          },
        },
        {
          id: 'review-pr',
          title: 'Step 3: Reviewing the Generated PR',
          content:
            'When the agent finishes, it opens a pull request linked to the original issue. The PR description includes a summary of changes, the reasoning behind implementation decisions, and a list of all modified files. The PR is created on a branch named by the agent, typically following a pattern like copilot/issue-42.\n\nReview the PR as you would review any pull request from a team member. Check the implementation logic, verify that tests are comprehensive, and ensure the code follows your project conventions. The agent often adds helpful comments in the PR explaining non-obvious decisions or areas where it made assumptions.\n\nIf changes are needed, you can leave review comments on the PR. The agent can process review feedback and push additional commits to address your comments. Simply request changes in your review and the agent will iterate. This review cycle continues until you are satisfied and approve the PR for merging.',
          code: {
            language: 'bash',
            snippet:
              '# Review the PR generated by the Coding Agent\ngh pr list --author "@copilot"\n\n# View a specific PR\ngh pr view 87 --web\n\n# Check the diff\ngh pr diff 87\n\n# Leave a review comment requesting changes\ngh pr review 87 --request-changes \\\n  --body "Please add input validation for the limit parameter.\n  It should be a positive integer between 1 and 100."\n\n# After the agent addresses feedback, approve the PR\ngh pr review 87 --approve\ngh pr merge 87 --squash',
          },
        },
      ],
    },
    {
      id: 'self-review-security',
      title: 'Self-Review & Security Scanning',
      description:
        'Learn how the Coding Agent reviews its own code for quality and security before submitting the PR.',
      duration: '10 min',
      steps: [
        {
          id: 'agent-self-review',
          title: 'How the Agent Reviews Its Own Code',
          content:
            'Before opening a pull request, the Coding Agent performs a self-review of its changes. This self-review step is designed to catch obvious issues before human review, saving you time and improving the overall quality of generated PRs.\n\nDuring self-review, the agent re-reads the diff of all changes it made and checks for common issues: unused imports, inconsistent naming, missing error handling, incomplete implementations, and logical errors. If it finds issues, it fixes them before submitting the PR. This is similar to the practice of reviewing your own diff before requesting a code review.\n\nThe self-review also verifies that the changes align with the original issue requirements. The agent compares its implementation against the acceptance criteria listed in the issue and ensures each requirement is met. If it detects a gap — such as a missing test case or an unhandled edge case — it goes back and adds the missing piece.',
        },
        {
          id: 'security-scanning',
          title: 'Automated Security Scanning',
          content:
            'The Coding Agent integrates with GitHub security features to scan its own code for vulnerabilities. When the agent opens a PR, GitHub automatically runs any configured security scanning tools including CodeQL, Dependabot alerts, and secret scanning. The agent is aware of these results and can fix security issues before you even see the PR.\n\nCommon security issues the agent checks for include SQL injection vulnerabilities, cross-site scripting (XSS) in web code, hardcoded credentials, insecure dependency usage, and path traversal vulnerabilities. When the agent detects a potential issue, it refactors the code to use secure patterns — parameterized queries instead of string concatenation, proper output encoding instead of raw HTML insertion, and environment variables instead of hardcoded secrets.\n\nFor projects with custom security policies, you can include security requirements in your .github/copilot-instructions.md file. For example: "All database queries must use parameterized statements. All user input must be validated with zod schemas. All API endpoints must require authentication." These instructions guide the agent to follow secure coding practices from the start.',
          code: {
            language: 'typescript',
            snippet:
              '// The agent avoids insecure patterns automatically\n\n// Insecure — agent will NOT generate this:\nconst query = `SELECT * FROM users WHERE id = \'${userId}\'`;\n\n// Secure — agent generates parameterized queries:\nconst query = "SELECT * FROM users WHERE id = $1";\nconst result = await db.query(query, [userId]);\n\n// Insecure — agent will NOT generate this:\napp.get("/file", (req, res) => {\n  const filePath = req.query.path as string;\n  res.sendFile(filePath);  // Path traversal vulnerability!\n});\n\n// Secure — agent validates and restricts paths:\nimport path from "path";\n\napp.get("/file", (req, res) => {\n  const fileName = path.basename(req.query.path as string);\n  const safePath = path.join(__dirname, "public", fileName);\n  res.sendFile(safePath);\n});',
          },
          exercise: {
            prompt:
              'Review this code for security issues: a login endpoint that concatenates user input directly into a SQL query, returns detailed error messages including stack traces, and stores the session token in a cookie without the HttpOnly flag. List all the vulnerabilities you find.',
            hint: 'Look for SQL injection, information disclosure via stack traces, and insecure cookie configuration. Think about what a malicious user could exploit.',
          },
        },
        {
          id: 'quality-checks',
          title: 'Quality Checks and CI Integration',
          content:
            'The Coding Agent respects your existing CI/CD pipeline. When it opens a PR, your GitHub Actions workflows run automatically just as they would for any human-authored PR. The agent monitors the CI results and can respond to failures by pushing additional commits.\n\nIf a linting check fails, the agent reads the linter output and fixes the style issues. If tests fail, it analyzes the test output to determine whether the failure is in the new code (which it will fix) or a pre-existing flaky test (which it will note in the PR description). If a build fails due to a type error, the agent fixes the type issue.\n\nThis CI integration ensures that agent-generated PRs meet the same quality bar as human-authored PRs. Your branch protection rules, required status checks, and review requirements all apply. The Coding Agent is treated as a contributor that must pass the same gates as everyone else on the team.',
          code: {
            language: 'yaml',
            snippet:
              '# .github/workflows/ci.yml — runs on agent PRs too\nname: CI\n\non:\n  pull_request:\n    branches: [main]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      - run: npm ci\n      - run: npm run lint\n      - run: npm run typecheck\n      - run: npm test\n\n  # The Coding Agent will see these results\n  # and fix any failures it caused',
          },
        },
      ],
    },
    {
      id: 'model-picker',
      title: 'Model Picker & Optimization',
      description:
        'Choose the right model for different tasks and understand the tradeoffs between speed, cost, and quality.',
      duration: '10 min',
      steps: [
        {
          id: 'choosing-models',
          title: 'Choosing Models for Different Tasks',
          content:
            'GitHub Copilot supports multiple AI models, and different models excel at different types of tasks. The model picker lets you select which model to use for a given interaction, either in Chat, Agent Mode, or the Coding Agent. Understanding the strengths of each model helps you get the best results.\n\nLarger, more capable models like Claude Sonnet or GPT-4 produce higher-quality code for complex tasks — architectural decisions, nuanced refactoring, and multi-file implementations. They are better at understanding subtle requirements and generating idiomatic code. However, they are slower and cost more to run.\n\nSmaller, faster models are excellent for routine tasks — generating boilerplate, writing simple utility functions, adding documentation, and formatting code. They respond much more quickly and use fewer resources. For most day-to-day coding tasks, these models are more than sufficient.',
          code: {
            language: 'bash',
            snippet:
              '# Model selection guidance:\n#\n# Complex tasks (use premium models):\n#   - Architectural refactoring\n#   - Multi-file feature implementation\n#   - Complex algorithm design\n#   - Security-sensitive code\n#\n# Routine tasks (use fast models):\n#   - Boilerplate generation\n#   - Simple utility functions\n#   - Documentation writing\n#   - Code formatting and cleanup\n#   - Test generation for simple functions\n#\n# You can change models in:\n#   - VS Code: Chat panel model dropdown\n#   - GitHub.com: Settings > Copilot > Model',
          },
        },
        {
          id: 'cost-quality-tradeoffs',
          title: 'Cost vs Quality Tradeoffs',
          content:
            'When using Copilot in an organization, model selection has cost implications. Premium models consume more of your usage quota, while standard and fast models are more economical. Understanding these tradeoffs helps you optimize your Copilot usage.\n\nA practical strategy is to start with a standard model for most tasks and switch to a premium model when the task requires deeper reasoning. If you ask a standard model to implement something and the result is not quite right, switching to a premium model often solves the issue. This "escalation" approach balances cost and quality.\n\nFor the Coding Agent specifically, model selection affects both the quality of generated code and the number of iterations needed. A more capable model often completes a task in fewer iterations, which can offset its higher per-request cost. Monitor your usage metrics in the GitHub organization settings to find the right balance for your team.',
          exercise: {
            prompt:
              'Try the same coding task with two different models — a fast model and a premium model. Compare the results for code quality, correctness, and how well each follows your project conventions. Note which tasks benefit most from the premium model.',
            hint: 'A good test task is implementing a moderately complex algorithm like a debounce function with cancel support, or a LRU cache class. These tasks have enough complexity to show model differences.',
          },
        },
        {
          id: 'model-best-practices',
          title: 'Model Selection Best Practices',
          content:
            'Over time, you will develop an intuition for which model to use for different tasks. Here are some guidelines to start with. Use premium models when the task requires understanding complex business logic, when security is critical, when the code needs to integrate with a large existing codebase, or when previous attempts with a standard model produced unsatisfactory results.\n\nUse standard models for most everyday coding tasks. Writing functions that follow clear patterns, generating tests from existing code, refactoring simple structures, and adding error handling to straightforward code are all tasks where standard models perform excellently.\n\nUse fast models for code completion, documentation, renaming variables, generating boilerplate configuration files, and simple transformations. These tasks do not require deep reasoning and benefit most from fast response times. In VS Code, you can set different default models for inline completions versus chat, optimizing each interaction type independently.',
          code: {
            language: 'json',
            snippet:
              '// VS Code settings for model optimization\n{\n  "github.copilot.chat.models": {\n    "default": "claude-sonnet",\n    "fast": "gpt-4o-mini"\n  },\n  // Use different models for different interaction types:\n  // - Inline completions: fast model (speed matters)\n  // - Chat questions: standard model (good balance)\n  // - Agent mode: premium model (quality matters)\n}',
          },
        },
      ],
    },
    {
      id: 'managing-sessions',
      title: 'Managing Agent Sessions',
      description:
        'Navigate the GitHub UI to view agent sessions, access logs, review history, and manage ongoing work.',
      duration: '10 min',
      steps: [
        {
          id: 'agents-tab',
          title: 'The Agents Tab in GitHub UI',
          content:
            'GitHub provides a dedicated Agents tab where you can monitor all Copilot Coding Agent sessions for your repository. This tab shows active sessions, completed sessions, and any sessions that encountered errors. It is your central dashboard for managing agent activity.\n\nEach session entry shows the linked issue, the current status (queued, in progress, completed, or failed), the branch name, and the duration. You can click into any session to see detailed logs of what the agent did, including which files it read, what changes it made, which commands it ran, and any errors it encountered.\n\nThe Agents tab is accessible from the repository page on GitHub. Look for it alongside other tabs like Code, Issues, Pull requests, and Actions. If you do not see it, ensure that your repository has Copilot enabled and that your organization plan includes the Coding Agent feature.',
          code: {
            language: 'bash',
            snippet:
              '# View agent sessions via GitHub CLI\n# List recent Copilot PRs for your repository\ngh pr list --author "app/copilot" --state all\n\n# View details of a specific agent-created PR\ngh pr view 95 --json title,body,state,statusCheckRollup\n\n# Check the linked issue\ngh issue view 42 --comments',
          },
        },
        {
          id: 'session-logs',
          title: 'Reading Session Logs',
          content:
            'Agent session logs provide a detailed record of every action the agent took. This includes file reads, file writes, terminal commands, test results, and decision points where the agent chose between multiple approaches. Understanding these logs helps you trust the agent output and identify areas where better issue descriptions could improve results.\n\nThe logs are structured chronologically, showing each step with timestamps. You can see when the agent read a file to understand existing patterns, when it decided on an approach, when it wrote code, and when it verified its work. Error entries show what went wrong and how the agent recovered.\n\nSession logs are also valuable for learning. By studying how the agent approaches tasks, you can improve your own prompting skills. If you notice the agent consistently misunderstands a certain type of requirement, you can adjust how you write issues to be clearer in that area.',
          exercise: {
            prompt:
              'After the Coding Agent completes a task, navigate to the Agents tab and read the session logs. Identify three things: (1) how the agent understood the task, (2) which files it examined for context, and (3) how it verified its changes.',
            hint: 'Look for the planning phase at the beginning of the logs, file read operations in the middle, and test executions near the end.',
          },
        },
        {
          id: 'session-management',
          title: 'Session History and Archiving',
          content:
            'Over time, your repository will accumulate many agent sessions. GitHub keeps a history of all sessions, allowing you to review past work, reference previous approaches, and learn from both successful and unsuccessful sessions.\n\nYou can filter sessions by status (completed, failed), by date range, or by the linked issue. This makes it easy to find a specific session or to analyze patterns in agent performance. For example, you might notice that the agent consistently succeeds on test-generation tasks but struggles with complex refactoring — this insight helps you assign the right tasks to the agent.\n\nFor repositories with heavy agent usage, archiving old sessions keeps the Agents tab manageable. Archived sessions are still accessible but do not clutter the main view. You can archive sessions individually or in bulk based on age or status. This is similar to archiving old GitHub Actions runs — it keeps your workspace clean while preserving the history for auditing and reference.',
          code: {
            language: 'bash',
            snippet:
              '# Session management tips:\n\n# View all Copilot-authored PRs (completed sessions)\ngh pr list --author "app/copilot" --state merged --limit 20\n\n# View failed or closed PRs (possibly failed sessions)\ngh pr list --author "app/copilot" --state closed --limit 10\n\n# Search for agent PRs related to a specific topic\ngh pr list --author "app/copilot" --search "pagination"\n\n# Review the timeline of an agent\'s work\ngh pr view 95 --comments',
          },
        },
      ],
    },
  ],
};
