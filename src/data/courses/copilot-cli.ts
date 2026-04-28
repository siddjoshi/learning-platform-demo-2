import { Course } from '../../types/course';

export const copilotCliCourse: Course = {
  id: 'copilot-cli',
  title: 'Copilot in the CLI',
  description:
    'Take GitHub Copilot beyond the editor and into your terminal. Learn to use Copilot CLI for natural-language coding, autopilot mode for hands-off execution, fleet mode for parallel agents, and custom skills for reusable workflows.',
  icon: '⌨️',
  difficulty: 'Intermediate',
  duration: '45 min',
  tags: ['cli', 'terminal', 'autopilot', 'fleet'],
  lessons: [
    {
      id: 'getting-started-cli',
      title: 'Getting Started with Copilot CLI',
      description:
        'Install Copilot CLI, authenticate with your GitHub account, and run your first natural-language prompt from the terminal.',
      duration: '8 min',
      steps: [
        {
          id: 'cli-installation',
          title: 'Installing Copilot CLI',
          content:
            'Copilot CLI brings AI-powered coding assistance directly to your terminal. It works outside of any specific editor, making it ideal for terminal-centric workflows, remote servers, and automation pipelines. You can install it via npm, Homebrew on macOS, or download it directly from GitHub.\n\nThe npm installation is the most universal option and works on Windows, macOS, and Linux. After installation, the "copilot" command becomes available in your terminal. The Homebrew option is convenient for macOS users who prefer managing tools through their package manager.\n\nCopilot CLI requires Node.js 18 or later. If you do not have Node.js installed, download it from nodejs.org or use a version manager like nvm or fnm. Once installed, verify the installation by running "copilot --version" in your terminal.',
          code: {
            language: 'bash',
            snippet:
              '# Install via npm (works on all platforms)\nnpm install -g @githubnext/github-copilot-cli\n\n# Install via Homebrew (macOS)\nbrew install gh-copilot\n\n# Verify installation\ncopilot --version\n\n# Alternative: Use as a GitHub CLI extension\ngh extension install github/gh-copilot\ngh copilot --help',
          },
        },
        {
          id: 'cli-authentication',
          title: 'Authenticating with GitHub',
          content:
            'After installation, you need to authenticate with your GitHub account to use Copilot CLI. Run the authentication command and follow the prompts. The CLI will open a browser window where you authorize access to your GitHub account, similar to how the VS Code extension authenticates.\n\nOnce authenticated, the CLI stores your credentials securely and reuses them for future sessions. If you are already authenticated with the GitHub CLI (gh), Copilot CLI can often reuse that authentication automatically, saving you the extra step.\n\nFor enterprise environments with SSO requirements, the CLI supports token-based authentication. You can create a personal access token with the copilot scope and provide it to the CLI. This is also useful for CI/CD pipelines or remote servers where browser-based OAuth is not practical.',
          code: {
            language: 'bash',
            snippet:
              '# Authenticate using browser-based OAuth\ncopilot auth login\n\n# If you use the GitHub CLI extension:\ngh auth login\ngh copilot suggest "hello world in python"\n\n# Token-based authentication for CI/CD\nexport GITHUB_TOKEN=ghp_xxxxxxxxxxxx\ncopilot auth status\n\n# Check your authentication status\ncopilot auth status',
          },
          exercise: {
            prompt:
              'Install Copilot CLI on your machine using the method appropriate for your operating system. Authenticate with your GitHub account and verify the setup by running "copilot --version" and "copilot auth status".',
            hint: 'If you already have the GitHub CLI installed, using the gh extension method (gh extension install github/gh-copilot) is the quickest path.',
          },
        },
        {
          id: 'first-cli-prompt',
          title: 'Your First CLI Prompt',
          content:
            'With installation and authentication complete, you are ready to use Copilot CLI. The simplest way to interact with it is by starting an interactive session. Type "copilot" in your terminal to enter an interactive chat session where you can type natural-language prompts and receive responses with code, explanations, and terminal commands.\n\nCopilot CLI understands your project context. When you run it from within a project directory, it can read your files, understand the project structure, and provide contextual assistance. For example, asking "What testing framework does this project use?" will cause the CLI to inspect your package.json and test configuration to give an accurate answer.\n\nYou can also use Copilot CLI for one-off commands without entering interactive mode. This is useful for quick questions or for integrating Copilot into shell scripts and aliases. The CLI outputs responses directly to your terminal with syntax-highlighted code blocks.',
          code: {
            language: 'bash',
            snippet:
              '# Start an interactive Copilot session\ncopilot\n\n# One-off question (no interactive session)\ngh copilot suggest "find all TypeScript files larger than 100KB"\n# Output: find . -name "*.ts" -size +100k\n\ngh copilot explain "git rebase -i HEAD~5"\n# Output: Explains interactive rebase of last 5 commits\n\n# Ask about your project\ncopilot "What does this project do?"\ncopilot "How do I run the tests?"\ncopilot "Create a new Express route for /api/health"',
          },
        },
      ],
    },
    {
      id: 'core-commands',
      title: 'Core Commands & Workflows',
      description:
        'Master the core Copilot CLI workflows: natural-language coding, file operations, codebase search, and debugging from the terminal.',
      duration: '10 min',
      steps: [
        {
          id: 'natural-language-coding',
          title: 'Natural Language Coding',
          content:
            'The primary power of Copilot CLI is translating your natural-language intent into working code. Instead of memorizing syntax or looking up API documentation, you describe what you want and the CLI generates the implementation. This works for any programming language and framework.\n\nFor example, you can say "Create a TypeScript function that reads a CSV file and returns an array of objects where each column header becomes a key." The CLI will generate a complete function with proper typing, file reading, and parsing logic. You can then refine the result: "Add error handling for missing files and malformed CSV rows."\n\nThe CLI is also excellent at translating between languages. If you have a Python function and need the TypeScript equivalent, paste the function and ask for a translation. The CLI understands idioms in both languages and produces natural-sounding code in the target language rather than a mechanical line-by-line translation.',
          code: {
            language: 'typescript',
            snippet:
              '// Prompt: "Create a function that reads a CSV file and returns\n// an array of objects"\n\nimport { readFileSync } from "fs";\n\ninterface CsvRow {\n  [key: string]: string;\n}\n\nfunction parseCsv(filePath: string): CsvRow[] {\n  const content = readFileSync(filePath, "utf-8");\n  const lines = content.trim().split("\\n");\n\n  if (lines.length === 0) return [];\n\n  const headers = lines[0].split(",").map((h) => h.trim());\n\n  return lines.slice(1).map((line) => {\n    const values = line.split(",").map((v) => v.trim());\n    const row: CsvRow = {};\n    headers.forEach((header, index) => {\n      row[header] = values[index] ?? "";\n    });\n    return row;\n  });\n}',
          },
        },
        {
          id: 'file-operations',
          title: 'File Operations and Code Editing',
          content:
            'Copilot CLI can directly create, edit, and manage files in your project. You can ask it to create new files with specific content, modify existing files, rename or move files, and even restructure your project directory. All file changes are shown as diffs before being applied, giving you the chance to review and approve.\n\nFor example, "Create a new React component at src/components/Modal.tsx with open/close state, a title prop, and a children prop" will generate the component file with proper TypeScript typing. Or "Add a try/catch block around the database call in src/services/user.ts" will show the specific edit to make.\n\nThe CLI can also perform bulk operations across multiple files. Asking "Add use strict to the top of every JavaScript file in the src directory" or "Rename all occurrences of userId to userID across the project" will generate a series of file edits that you can review and apply. This is much faster than manual find-and-replace for context-sensitive changes.',
          code: {
            language: 'bash',
            snippet:
              '# File creation\ncopilot "Create a .env.example file with placeholders for\n  DATABASE_URL, API_KEY, JWT_SECRET, and PORT"\n\n# File editing\ncopilot "Add input validation to the createUser function\n  in src/services/user.ts using zod"\n\n# Bulk operations\ncopilot "Add copyright headers to all .ts files in src/"\n\n# Project restructuring\ncopilot "Move all test files from __tests__/ directories\n  to a top-level tests/ directory matching the src structure"',
          },
          exercise: {
            prompt:
              'Use Copilot CLI to create a new configuration file for your project. Ask it to "Create a .prettierrc.json file with 2-space indentation, double quotes, trailing commas, and 100 character line width." Then ask it to "Create a matching .prettierignore file for node_modules, dist, and coverage directories."',
            hint: 'Run these commands from your project root directory so the CLI creates the files in the correct location.',
          },
        },
        {
          id: 'search-and-debug',
          title: 'Codebase Search and Debugging',
          content:
            'Copilot CLI excels at helping you navigate and understand unfamiliar code. You can ask questions like "Where is the authentication middleware defined?" or "What functions call the sendEmail utility?" and the CLI will search your codebase and provide answers with file paths and line numbers.\n\nFor debugging, describe the problem in natural language: "My Express server returns 500 on POST /api/users — the error log shows TypeError: Cannot read properties of undefined." The CLI will analyze the relevant code, identify likely causes, and suggest fixes. It considers the error message, the affected route handler, and the middleware chain.\n\nYou can also ask the CLI to help with shell commands for debugging: "How do I check which process is using port 3000?" or "Show me the last 50 lines of the error log." The CLI generates the correct shell commands for your operating system, saving you from looking up OS-specific syntax.',
          code: {
            language: 'bash',
            snippet:
              '# Codebase search\ncopilot "Where is the database connection pool configured?"\ncopilot "Which files import the Logger class?"\ncopilot "Show me all API route handlers"\n\n# Debugging help\ncopilot "This test is failing with: Expected 3 but received 2.\n  The test is in tests/cart.test.ts line 45"\n\n# Shell command help\ngh copilot suggest "find all files modified in the last 24 hours"\n# Output: find . -mtime -1 -type f\n\ngh copilot suggest "check disk usage of current directory"\n# Output: du -sh .\n\ngh copilot explain "ps aux | grep node | awk \'{print $2}\' | xargs kill"\n# Output: Explains each part of the pipeline',
          },
        },
      ],
    },
    {
      id: 'autopilot-mode',
      title: 'Autopilot Mode',
      description:
        'Let Copilot CLI work autonomously on multi-step tasks with automatic error correction, test fixing, and iterative implementation.',
      duration: '10 min',
      steps: [
        {
          id: 'what-is-autopilot',
          title: 'What is Autopilot Mode?',
          content:
            'Autopilot mode is the CLI equivalent of Agent Mode in VS Code. When you run Copilot CLI in autopilot mode, it takes a high-level goal and autonomously executes a series of steps to achieve it. It creates files, edits code, runs tests, analyzes errors, and iterates until the task is complete — all without requiring manual approval for each step.\n\nIn the standard interactive mode, you review and approve each change before it is applied. Autopilot removes this approval loop, allowing the CLI to work continuously. This is ideal for tasks where you trust the outcome can be verified by tests, such as implementing a feature with a test suite or fixing a set of linting errors.\n\nAutopilot mode is activated by passing the --autopilot flag or selecting autopilot when prompted. When running in autopilot, the CLI displays a real-time log of its actions so you can monitor progress. If something goes seriously wrong, you can interrupt with Ctrl+C to stop execution and review the changes made so far.',
          code: {
            language: 'bash',
            snippet:
              '# Run Copilot CLI in autopilot mode\ncopilot --autopilot "Add form validation to the signup page\n  with email format checking, password strength meter,\n  and matching password confirmation"\n\n# Autopilot will:\n# 1. Read the current signup page component\n# 2. Identify the form fields\n# 3. Add validation logic\n# 4. Create or update tests\n# 5. Run tests to verify\n# 6. Fix any issues found\n# 7. Report completion\n\n# You can watch the progress in real-time\n# Press Ctrl+C to stop if needed',
          },
        },
        {
          id: 'multi-step-tasks',
          title: 'Multi-Step Tasks in Autopilot',
          content:
            'Autopilot mode shines with tasks that naturally decompose into multiple steps. Consider a task like "Migrate the user service from callbacks to async/await." This involves reading the current implementation, identifying all callback-based functions, converting each one to async/await, updating the callers, adjusting error handling from error-first callbacks to try/catch, and running tests to verify nothing broke.\n\nThe CLI handles this entire sequence automatically. It starts by reading the file to understand the current pattern, creates a mental model of what needs to change, and then works through the conversions methodically. After each significant change, it runs the test suite to catch regressions early.\n\nFor complex multi-step tasks, it helps to be specific about the scope. Instead of "refactor everything," say "Convert all functions in src/services/user.ts from callbacks to async/await, then update the route handlers in src/routes/users.ts to use await instead of .then()." Scoped prompts lead to more focused and successful autopilot runs.',
          code: {
            language: 'typescript',
            snippet:
              '// Before autopilot: callback-based code\nfunction getUser(id: string, callback: (err: Error | null, user?: User) => void) {\n  db.query("SELECT * FROM users WHERE id = $1", [id], (err, result) => {\n    if (err) return callback(err);\n    if (result.rows.length === 0) return callback(new Error("Not found"));\n    callback(null, result.rows[0]);\n  });\n}\n\n// After autopilot: async/await code\nasync function getUser(id: string): Promise<User> {\n  const result = await db.query("SELECT * FROM users WHERE id = $1", [id]);\n  if (result.rows.length === 0) {\n    throw new NotFoundError(`User ${id} not found`);\n  }\n  return result.rows[0];\n}',
          },
          exercise: {
            prompt:
              'Think of a multi-step refactoring task in your project. Write the autopilot prompt as specifically as possible. Include: what to change, which files are involved, what pattern to follow, and how to verify success. A good example: converting a module from CommonJS require to ES module imports.',
            hint: 'Include the source files and the target pattern. For example: "Convert all require() calls in src/utils/ to ES module import statements. Update module.exports to named exports. Verify by running npm run build."',
          },
        },
        {
          id: 'automatic-test-fixing',
          title: 'Automatic Test Fixing',
          content:
            'One of the most valuable autopilot features is automatic test fixing. When autopilot makes code changes and a test fails, it does not just report the failure — it analyzes the test output, determines whether the test needs updating (because the behavior intentionally changed) or the implementation needs fixing (because a bug was introduced), and takes corrective action.\n\nThis feedback loop is what makes autopilot reliable for refactoring tasks. Imagine converting a synchronous API to an asynchronous one. Many tests will fail because they do not use await. Autopilot recognizes this pattern and updates the tests to use async/await, adds missing await keywords, and adjusts assertions that depend on timing.\n\nAutopilot also distinguishes between tests that should change and tests that should not. If a test verifies core business logic that should remain the same after refactoring, and that test starts failing, autopilot treats it as a bug in the implementation and fixes the code rather than modifying the test. This distinction is key to maintaining the integrity of your test suite.',
          code: {
            language: 'bash',
            snippet:
              '# Autopilot test fixing cycle:\n#\n# Step 1: Autopilot makes code changes\n# Step 2: Runs: npm test\n# Step 3: Sees: 3 tests failing\n#   FAIL src/services/user.test.ts\n#   - getUser should return user by ID\n#     Expected: { name: "Alice" }\n#     Received: Promise { <pending> }\n#\n# Step 4: Analyzes — test needs await (behavior changed)\n# Step 5: Fixes test to use async/await\n# Step 6: Runs: npm test\n# Step 7: All tests pass\n#\n# Autopilot correctly identified that the test needed\n# updating because the function signature changed,\n# rather than reverting the implementation.',
          },
        },
      ],
    },
    {
      id: 'fleet-mode',
      title: 'Fleet Mode & Parallel Agents',
      description:
        'Scale your productivity by running multiple Copilot agents in parallel, each working on independent tasks simultaneously.',
      duration: '8 min',
      steps: [
        {
          id: 'what-is-fleet-mode',
          title: 'What is Fleet Mode?',
          content:
            'Fleet mode allows you to spawn multiple Copilot agents that work in parallel on independent tasks. Instead of processing tasks sequentially, fleet mode distributes them across multiple agents, dramatically reducing the total time for multi-part projects. Think of it as having a team of junior developers who can all work simultaneously.\n\nFleet mode is especially powerful when you have a plan with clearly independent tasks. For example, if your plan calls for creating five new API endpoints, each endpoint can be handled by a separate agent. Or if you need to add tests to ten different modules, ten agents can work on those simultaneously.\n\nThe key requirement for fleet mode is task independence. Each sub-agent works in isolation and cannot see the changes made by other agents. Tasks that depend on each other — such as creating a type definition that another task needs to import — should be handled sequentially or by a single agent. Fleet mode is for truly parallel work.',
          code: {
            language: 'bash',
            snippet:
              '# Fleet mode distributes independent tasks:\n#\n# Sequential (slow - one at a time):\n# Agent 1: Create user API      → 5 min\n# Agent 1: Create product API    → 5 min\n# Agent 1: Create order API      → 5 min\n# Total: 15 minutes\n#\n# Fleet mode (fast - all at once):\n# Agent 1: Create user API       → 5 min\n# Agent 2: Create product API    → 5 min  (parallel)\n# Agent 3: Create order API      → 5 min  (parallel)\n# Total: ~5 minutes',
          },
        },
        {
          id: 'running-fleet',
          title: 'Running Tasks in Fleet Mode',
          content:
            'To use fleet mode, describe your tasks as a set of independent work items. The CLI recognizes when tasks can be parallelized and offers to run them as a fleet. You can also explicitly request fleet mode when you know the tasks are independent.\n\nEach agent in the fleet operates in its own workspace context. It can read shared files from the repository but writes changes independently. After all agents complete, the CLI presents a combined view of all changes for your review. If there are conflicts — two agents modified the same file — the CLI highlights the conflict and helps you resolve it.\n\nFleet mode is particularly effective for test generation, documentation updates, and boilerplate creation. These tasks are naturally independent since each test file, documentation page, or component template does not depend on the others. You can ask the fleet to "Generate unit tests for all service modules in src/services/" and each service gets its own agent.',
          code: {
            language: 'bash',
            snippet:
              '# Running a fleet of agents\ncopilot --fleet "Create the following independent modules:\n  1. src/utils/validation.ts - Input validation helpers\n  2. src/utils/formatting.ts - String and date formatting\n  3. src/utils/encryption.ts - Password hashing and JWT helpers\n  4. src/utils/pagination.ts - Pagination calculation utilities\n  Each module should have full JSDoc documentation\n  and a corresponding test file in src/utils/__tests__/"\n\n# The CLI spawns 4 agents working in parallel\n# Each agent creates its module and test file independently\n# Results are combined and presented for review',
          },
          exercise: {
            prompt:
              'Identify four independent tasks in your project that could be done in parallel. Write a fleet mode prompt that describes all four tasks clearly. Good candidates: creating utility modules, adding tests to different files, or generating documentation for separate components.',
            hint: 'Make sure the tasks truly are independent — they should not modify the same files or depend on each other. Utility modules with separate test files are a perfect fleet mode use case.',
          },
        },
        {
          id: 'fleet-best-practices',
          title: 'Fleet Mode Best Practices',
          content:
            'To get the best results from fleet mode, follow these guidelines. First, ensure each task is truly independent. If task B depends on the output of task A, they cannot run in parallel. Sequence dependent tasks and parallelize only the independent ones.\n\nSecond, provide consistent context and conventions across all tasks. If you want all modules to follow the same error handling pattern, state that once in the fleet prompt rather than repeating it for each task. The CLI distributes this shared context to all agents.\n\nThird, keep individual tasks scoped appropriately. Each sub-agent has a limited context window, so a task that requires understanding your entire codebase is better suited for a single agent in autopilot mode. Fleet tasks should be self-contained — "create this module with these functions" rather than "refactor the entire authentication system." A good fleet task can be described in one or two sentences and completed without deep knowledge of other parts of the codebase.',
          code: {
            language: 'bash',
            snippet:
              '# Good fleet prompt — clear, independent, consistent:\ncopilot --fleet "Create these API middleware modules.\n  Each should be an Express middleware function with\n  TypeScript types, error handling, and tests.\n\n  Shared conventions:\n  - Export a factory function that returns the middleware\n  - Use the AppError class from src/errors for errors\n  - Tests should use supertest\n\n  Tasks:\n  1. src/middleware/rateLimit.ts   - Rate limiting by IP\n  2. src/middleware/cors.ts        - CORS with config options\n  3. src/middleware/requestId.ts   - Add UUID request IDs\n  4. src/middleware/compression.ts - Response compression"',
          },
        },
      ],
    },
    {
      id: 'background-skills',
      title: 'Background Offload & Custom Skills',
      description:
        'Delegate tasks to the cloud, define reusable custom skills, and extend Copilot CLI with your own workflows.',
      duration: '9 min',
      steps: [
        {
          id: 'background-offload',
          title: 'Background Task Delegation',
          content:
            'Copilot CLI can offload long-running tasks to the cloud, freeing your terminal for other work. Background offload is useful for tasks that take a significant amount of time, such as large-scale refactoring, generating an extensive test suite, or processing a batch of file conversions. You start the task, get a session ID, and check back later for results.\n\nWhen a task runs in the background, it executes in a cloud environment similar to the Coding Agent. It has access to your repository and can read files, make changes, and run commands. The difference is that you initiated it from the CLI rather than from a GitHub issue.\n\nBackground tasks are tracked by session ID. You can list active sessions, check the status of a specific session, and retrieve the results when the task completes. If a background task fails, you get detailed error logs that explain what went wrong and at which step.',
          code: {
            language: 'bash',
            snippet:
              '# Start a background task\ncopilot --background "Generate comprehensive test suites\n  for all 15 modules in src/services/.\n  Each test file should have at least 10 test cases\n  covering happy paths, edge cases, and error conditions."\n\n# Output: Session started: abc-123\n# Continue working in your terminal...\n\n# Check status later\ncopilot session status abc-123\n# Output: Running (8/15 modules completed)\n\n# Retrieve results when done\ncopilot session results abc-123\n# Output: Shows all generated test files for review',
          },
        },
        {
          id: 'custom-skills',
          title: 'Defining Custom Skills',
          content:
            'Custom skills are reusable prompts and workflows that you can define and invoke by name. Instead of typing a long, detailed prompt every time you need to perform a common task, you define a skill once and then invoke it with a short command. Skills can include instructions, constraints, file patterns, and even multi-step workflows.\n\nSkills are defined in configuration files in your project or user directory. Each skill has a name, a description, and a set of instructions that are included as context when the skill is invoked. Think of them as macros for Copilot — predefined prompts that encode your team best practices.\n\nFor example, you might define a "new-endpoint" skill that includes all your team conventions for creating API endpoints: the file structure, error handling patterns, validation approach, test structure, and documentation format. Then when you need a new endpoint, you invoke the skill with just the endpoint-specific details.',
          code: {
            language: 'json',
            snippet:
              '// .github/copilot-skills.json\n{\n  "skills": {\n    "new-component": {\n      "description": "Create a new React component with tests",\n      "instructions": [\n        "Create a functional React component using TypeScript",\n        "Use CSS modules for styling (ComponentName.module.css)",\n        "Export the component as a named export",\n        "Create a test file using Vitest and Testing Library",\n        "Include at least: render test, props test, event handler test",\n        "Add JSDoc documentation with @example"\n      ]\n    },\n    "new-endpoint": {\n      "description": "Create a REST API endpoint with validation",\n      "instructions": [\n        "Use Express router with TypeScript types",\n        "Add zod validation for request body and params",\n        "Use the standard error handler from src/middleware/errors",\n        "Add request/response logging",\n        "Create integration tests using supertest",\n        "Add OpenAPI JSDoc annotations"\n      ]\n    }\n  }\n}',
          },
          exercise: {
            prompt:
              'Define a custom skill for a common task in your project. Good candidates include: creating new test files, setting up new service modules, or generating migration scripts. Write the skill definition with at least 5 specific instructions.',
            hint: 'Think about a task you do repeatedly where you always follow the same pattern. Document that pattern as a skill with specific, actionable instructions.',
          },
        },
        {
          id: 'extending-cli',
          title: 'Extending the CLI with Custom Workflows',
          content:
            'Beyond individual skills, you can create complete custom workflows that chain multiple Copilot actions together. A workflow might start by analyzing a directory, then generating code based on what it finds, running tests, and finally committing the changes. This lets you automate entire development processes.\n\nWorkflows are especially powerful when combined with shell scripting. You can create a shell script that invokes Copilot CLI at key decision points, using the AI to handle the creative parts while the script manages the mechanical steps. For example, a "scaffold-feature" script might create the directory structure, then invoke Copilot to generate each file with project-specific conventions.\n\nCustom workflows also integrate well with CI/CD pipelines. You can use Copilot CLI in a GitHub Action to automatically generate changelog entries from commit messages, create release notes, update documentation based on code changes, or generate type definitions from API schemas. The CLI acts as an AI-powered build step that handles tasks traditionally requiring human judgment.',
          code: {
            language: 'bash',
            snippet:
              '#!/bin/bash\n# scaffold-feature.sh — Custom workflow using Copilot CLI\n\nFEATURE_NAME=$1\nBASE_DIR="src/features/${FEATURE_NAME}"\n\n# Step 1: Create directory structure\nmkdir -p "${BASE_DIR}/"{components,hooks,services,__tests__}\n\n# Step 2: Generate the service layer\ncopilot "Create ${BASE_DIR}/services/${FEATURE_NAME}Service.ts\n  following the patterns in src/features/auth/services/authService.ts"\n\n# Step 3: Generate the main component\ncopilot "Create ${BASE_DIR}/components/${FEATURE_NAME}Page.tsx\n  as the main page component using the service from step 2"\n\n# Step 4: Generate tests\ncopilot "Create tests for the service and component\n  in ${BASE_DIR}/__tests__/"\n\n# Step 5: Run tests to verify\nnpm test -- --testPathPattern="${BASE_DIR}"\n\necho "Feature ${FEATURE_NAME} scaffolded successfully!"',
          },
        },
      ],
    },
  ],
};
