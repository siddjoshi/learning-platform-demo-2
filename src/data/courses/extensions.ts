import { Course } from '../../types/course';

export const extensionsCourse: Course = {
  id: 'extensions',
  title: 'Copilot Extensions & Custom Agents',
  description:
    'Learn how to extend GitHub Copilot beyond its built-in capabilities by building custom extensions, creating agent personas, and defining reusable skills. This course covers the full extensions ecosystem — from discovering and installing community extensions in the marketplace to developing your own chat participants, slash commands, and autonomous agents that integrate seamlessly into developer workflows.',
  icon: '🧩',
  difficulty: 'Intermediate',
  duration: '35 min',
  tags: ['extensions', 'plugins', 'custom-agents', 'skills'],
  lessons: [
    // ── Lesson 1: Copilot Extensions Ecosystem ──────────────────────────
    {
      id: 'extensions-ecosystem',
      title: 'Copilot Extensions Ecosystem',
      description:
        'Understand the landscape of GitHub Copilot extensions, explore the marketplace, and learn about the different extension types available.',
      duration: '8 min',
      steps: [
        {
          id: 'ecosystem-overview',
          title: 'Overview of the Ecosystem',
          content: `GitHub Copilot Extensions represent a powerful paradigm shift in how developers interact with AI-assisted tooling. Rather than relying solely on the capabilities shipped by GitHub, the extensions ecosystem allows third-party developers, enterprises, and individual contributors to build custom integrations that expand Copilot's reach into virtually any domain — from database management to cloud infrastructure, design systems to compliance checking.

The ecosystem is built on an open architecture that lets extensions participate directly in the Copilot Chat experience. Extensions can respond to natural-language prompts, access external APIs, execute specialized logic, and return rich responses. This means a team building microservices on AWS can install an extension that understands their specific infrastructure, while a data-science team can add an extension that generates pandas pipelines tailored to their schemas.

At its core, the ecosystem is organized around three pillars: the GitHub Marketplace where extensions are discovered and installed, the Extensions API that developers use to build new extensions, and the runtime environment inside VS Code and GitHub.com that hosts and executes them. Understanding how these pillars connect is the first step toward leveraging — or contributing to — the ecosystem.`,
        },
        {
          id: 'exploring-marketplace',
          title: 'Exploring the Marketplace',
          content: `The GitHub Marketplace is the central hub for discovering Copilot extensions. You can browse extensions by category, popularity, or publisher, and each listing includes a description, usage instructions, permissions required, and user reviews. Extensions are installed at either the organization level or the individual-account level, depending on the publisher's configuration.

When evaluating an extension, pay attention to its permission scopes. Some extensions only need read access to your conversation context, while others may request access to repository contents or external service credentials. GitHub enforces a consent flow so that users and organization admins can review exactly what data an extension will access before approving it.

To explore the marketplace, navigate to github.com/marketplace and filter by the "Copilot" category, or search directly from VS Code by opening the Extensions view and searching for "GitHub Copilot" related keywords. You will find extensions published by GitHub, verified partners, and community contributors.`,
          code: {
            language: 'bash',
            snippet: `# Browse Copilot extensions from the CLI
gh extension list

# Install a Copilot extension from the marketplace
gh extension install <owner>/<extension-name>

# Search for extensions related to a topic
gh search repos --topic=copilot-extension --sort=stars`,
          },
          exercise: {
            prompt:
              'Visit the GitHub Marketplace and find three Copilot extensions that could be useful for your current project. Note their permission scopes and what chat commands they provide.',
            hint: 'Filter by the "Copilot" category and look for extensions related to your tech stack — e.g., Docker, Terraform, or your preferred testing framework.',
          },
        },
        {
          id: 'types-of-extensions',
          title: 'Types of Extensions',
          content: `Copilot extensions come in several flavors, each designed for a different level of interaction and complexity. Understanding the differences helps you choose the right approach when you decide to build your own.

**Chat Participants** are the most common type. A chat participant registers itself under a named handle (e.g., \`@database\`) and responds to user messages directed at that handle within Copilot Chat. Participants receive the conversation context and return a streamed response. They are ideal for domain-specific Q&A, code generation, and interactive guidance.

**Slash Commands** extend an existing chat participant (or the default Copilot participant) with discrete, action-oriented commands. For example, \`/explain\`, \`/tests\`, or \`/deploy\` can each trigger a focused workflow. Slash commands are perfect for repetitive actions that benefit from a shortcut.

**Agents** are the most powerful extension type. An agent can autonomously plan and execute multi-step tasks, call external tools, read and write files, and maintain state across turns. GitHub Copilot's own coding agent is an example. When you build a custom agent, you define a set of tools it can invoke and a system prompt that governs its behavior.`,
          code: {
            language: 'typescript',
            snippet: `// Simplified comparison of extension types

// 1. Chat Participant — responds to @handle mentions
// Registered via: vscode.chat.createChatParticipant('myExt.database', handler)

// 2. Slash Command — adds /commands to a participant
// Registered via: participant.commandProvider = { provideCommands: () => [...] }

// 3. Agent — autonomous multi-step execution
// Defined via: GitHub App + webhook endpoint + tool definitions`,
          },
        },
        {
          id: 'installing-managing-extensions',
          title: 'Installing & Managing Extensions',
          content: `Installing a Copilot extension typically involves two steps: authorizing the associated GitHub App and, if it ships a VS Code component, installing the VS Code extension. Organization administrators can pre-approve extensions for all members, or they can require individual consent on a per-user basis.

Once installed, extensions appear in the Copilot Chat panel. You can mention a chat participant with the \`@\` prefix (e.g., \`@docker help me optimize this Dockerfile\`) or invoke a slash command directly (e.g., \`/tests generate unit tests for this function\`). Extensions that provide agents may appear as selectable agents in the Copilot agent picker.

Managing extensions is straightforward. In VS Code, open the Extensions view and filter by installed extensions to see which Copilot-related extensions are active. On GitHub.com, visit Settings → Integrations → Applications to review and revoke GitHub App authorizations. For organization-wide management, admins use the Organization Settings → Copilot → Policies page to allow or block specific extensions.

It is good practice to periodically audit installed extensions, especially in enterprise environments. Remove extensions you no longer use, review changelog entries after updates, and ensure that permission scopes have not expanded unexpectedly.`,
          exercise: {
            prompt:
              'Install a Copilot extension of your choice from the marketplace, then invoke it in Copilot Chat with a test prompt. Verify it responds correctly and review its permissions in your GitHub App settings.',
            hint: 'Try a well-known extension like @docker or @azure to see how chat participants respond to domain-specific questions.',
          },
        },
      ],
    },

    // ── Lesson 2: Building a Custom Extension ───────────────────────────
    {
      id: 'building-custom-extension',
      title: 'Building a Custom Extension',
      description:
        'Walk through the complete process of creating a Copilot extension — from scaffolding the project to implementing handlers, registering commands, and publishing.',
      duration: '10 min',
      steps: [
        {
          id: 'project-setup',
          title: 'Project Setup',
          content: `Building a Copilot extension starts with setting up a Node.js project that follows the VS Code extension structure. You will need Node.js 18 or later, the \`yo\` and \`generator-code\` scaffolding tools, and the VS Code Extension API typings. The scaffold generates a ready-to-run project with a \`package.json\` that declares your extension's activation events, contributions, and dependencies.

The most important section of \`package.json\` for a Copilot extension is the \`contributes\` block. This is where you declare chat participants, slash commands, and any other UI contributions your extension provides. The \`chatParticipants\` contribution point tells VS Code to register your participant with a specific ID and display name when the extension activates.

After scaffolding, install the Copilot-specific npm packages. The \`@vscode/chat-extension-utils\` package provides helper functions for building chat responses, handling streaming, and integrating with the language model API. With the project in place, you are ready to implement the handler logic.`,
          code: {
            language: 'json',
            snippet: `{
  "name": "copilot-ext-demo",
  "displayName": "Copilot Demo Extension",
  "version": "0.1.0",
  "engines": { "vscode": "^1.93.0" },
  "activationEvents": [],
  "main": "./out/extension.js",
  "contributes": {
    "chatParticipants": [
      {
        "id": "copilot-ext-demo.codeReviewer",
        "fullName": "Code Reviewer",
        "name": "reviewer",
        "description": "Reviews code for best practices and security issues",
        "isSticky": true
      }
    ],
    "commands": [
      {
        "command": "copilot-ext-demo.helloWorld",
        "title": "Hello World"
      }
    ]
  },
  "dependencies": {
    "@vscode/prompt-tsx": "^0.2.0"
  },
  "devDependencies": {
    "@types/vscode": "^1.93.0",
    "typescript": "^5.4.0"
  }
}`,
          },
          exercise: {
            prompt:
              'Scaffold a new VS Code extension project using `yo code`, choose TypeScript, and add a chatParticipants entry to the generated package.json. Verify the project compiles with `npm run compile`.',
            hint: 'Run `npm install -g yo generator-code` first, then `yo code` and select "New Extension (TypeScript)". Add the chatParticipants block under "contributes".',
          },
        },
        {
          id: 'implementing-handler',
          title: 'Implementing the Extension Handler',
          content: `The handler function is the heart of your Copilot extension. It receives a chat request object containing the user's prompt, any referenced files or selections, and conversation history. Your handler processes this input and returns a streamed response using the \`vscode.ChatResponseStream\` API.

A typical handler follows this pattern: parse the incoming request, determine intent (optionally using the language model itself), gather any additional context, build a prompt, send it to the Copilot language model, and stream the result back to the user. You can also return markdown, code blocks, file trees, and interactive buttons in the response.

The \`request.command\` property tells you which slash command the user invoked (if any), allowing a single participant to handle multiple commands with different logic branches. The \`request.references\` array contains any files, selections, or other context the user attached with \`#file\` or \`#selection\` references. Leveraging these references lets your extension provide highly contextual answers.

Error handling is critical — if your handler throws, the user sees a generic error. Wrap your logic in try/catch blocks and use \`stream.markdown()\` to surface friendly error messages when something goes wrong.`,
          code: {
            language: 'typescript',
            snippet: `import * as vscode from 'vscode';

// Main handler for the @reviewer chat participant
const reviewHandler: vscode.ChatRequestHandler = async (
  request: vscode.ChatRequest,
  context: vscode.ChatContext,
  stream: vscode.ChatResponseStream,
  token: vscode.CancellationToken
): Promise<vscode.ChatResult> => {
  // Route to the appropriate command
  if (request.command === 'security') {
    stream.markdown('🔒 **Security Review**\\n\\n');
    stream.markdown('Analyzing your code for security vulnerabilities...\\n\\n');
  } else if (request.command === 'perf') {
    stream.markdown('⚡ **Performance Review**\\n\\n');
  } else {
    stream.markdown('📝 **General Code Review**\\n\\n');
  }

  // Access the language model to generate the review
  const models = await vscode.lm.selectChatModels({
    vendor: 'copilot',
    family: 'gpt-4o',
  });

  if (models.length > 0) {
    const messages = [
      vscode.LanguageModelChatMessage.User(
        \`Review the following code: \${request.prompt}\`
      ),
    ];
    const response = await models[0].sendRequest(messages, {}, token);

    for await (const chunk of response.text) {
      stream.markdown(chunk);
    }
  }

  return { metadata: { command: request.command ?? 'review' } };
};

// Register the participant when the extension activates
export function activate(extensionContext: vscode.ExtensionContext) {
  const participant = vscode.chat.createChatParticipant(
    'copilot-ext-demo.codeReviewer',
    reviewHandler
  );
  participant.iconPath = vscode.Uri.joinPath(
    extensionContext.extensionUri,
    'icon.png'
  );
  extensionContext.subscriptions.push(participant);
}`,
          },
        },
        {
          id: 'registering-slash-commands',
          title: 'Registering Slash Commands',
          content: `Slash commands give users a quick, discoverable way to invoke specific functionality within your chat participant. Instead of typing a long natural-language prompt, a user can type \`@reviewer /security\` to jump straight to a security-focused review. Commands are declared in \`package.json\` and handled in your participant's request handler.

Each slash command entry in the \`chatParticipants\` contribution includes a \`name\` and a \`description\`. The name is what the user types after the slash, and the description appears in the autocomplete dropdown, helping users discover available commands. Keep names short and descriptions actionable.

At runtime, when a user invokes a slash command, the \`request.command\` property in your handler is set to the command name. You can use a simple switch statement or a command registry pattern to route to the appropriate logic. For complex extensions with many commands, consider organizing each command handler into its own module for maintainability.

You can also dynamically adjust available commands based on context using the \`commandProvider\` property. This lets you show or hide commands depending on the file type the user has open, the repository they are working in, or any other contextual signal.`,
          code: {
            language: 'json',
            snippet: `{
  "contributes": {
    "chatParticipants": [
      {
        "id": "copilot-ext-demo.codeReviewer",
        "fullName": "Code Reviewer",
        "name": "reviewer",
        "description": "Reviews code for best practices and security issues",
        "isSticky": true,
        "commands": [
          {
            "name": "security",
            "description": "Focus on security vulnerabilities and injection risks"
          },
          {
            "name": "perf",
            "description": "Analyze performance bottlenecks and optimization opportunities"
          },
          {
            "name": "a11y",
            "description": "Check accessibility compliance and WCAG guidelines"
          },
          {
            "name": "summary",
            "description": "Generate a high-level summary of the selected code"
          }
        ]
      }
    ]
  }
}`,
          },
          exercise: {
            prompt:
              'Add two custom slash commands to your extension — one for generating documentation and one for suggesting refactors. Implement the routing logic in your handler and test both commands in the Extension Development Host.',
            hint: 'Add entries to the "commands" array in your chatParticipants config, then handle the new command names in your request handler\'s switch/if block.',
          },
        },
        {
          id: 'testing-publishing',
          title: 'Testing & Publishing',
          content: `Testing a Copilot extension involves two layers: unit tests for your handler logic and integration tests inside the VS Code Extension Development Host. For unit tests, you can mock the \`vscode\` API using libraries like \`@vscode/test-electron\` or by creating lightweight stubs for \`ChatRequest\`, \`ChatResponseStream\`, and \`CancellationToken\`. This lets you verify command routing, error handling, and prompt construction without launching a full VS Code instance.

For integration testing, press F5 in your extension project to open a new VS Code window with your extension loaded. Open Copilot Chat and interact with your participant by typing \`@yourParticipant\` followed by a prompt or slash command. Observe the responses, check the Output panel for logs, and iterate.

When you are ready to publish, use the \`vsce\` CLI tool to package your extension into a \`.vsix\` file and publish it to the Visual Studio Marketplace. You will need a Personal Access Token from your Azure DevOps organization and a publisher account. For Copilot-specific extensions that run as GitHub Apps (server-side agents), you also register the app on GitHub and configure the webhook endpoint.

Before publishing, review the VS Code extension guidelines: include a clear README, add a changelog, declare all required permissions, and test on multiple platforms. Extensions that integrate with external services should document their authentication flow and data handling practices.`,
          code: {
            language: 'bash',
            snippet: `# Install the VS Code Extension CLI
npm install -g @vscode/vsce

# Package the extension into a .vsix file
vsce package

# Publish to the Visual Studio Marketplace
vsce publish

# For pre-release versions
vsce publish --pre-release

# To create a GitHub App for a server-side Copilot agent:
# 1. Go to github.com/settings/apps → New GitHub App
# 2. Set the callback URL to your agent's webhook endpoint
# 3. Enable Copilot Agent permissions
# 4. Subscribe to the "copilot_agent" webhook event`,
          },
          exercise: {
            prompt:
              'Package your extension with `vsce package` and install the resulting .vsix file in VS Code using "Install from VSIX...". Test that all slash commands work correctly in the Extension Development Host.',
          },
        },
      ],
    },

    // ── Lesson 3: Custom Agent Personas ─────────────────────────────────
    {
      id: 'custom-agent-personas',
      title: 'Custom Agent Personas',
      description:
        'Learn how to shape Copilot behavior with custom instructions, persona configurations, and multi-agent workflows using markdown and configuration files.',
      duration: '9 min',
      steps: [
        {
          id: 'what-are-personas',
          title: 'What Are Agent Personas',
          content: `An agent persona is a set of instructions, constraints, and behavioral guidelines that shape how GitHub Copilot (or a custom Copilot agent) responds within a particular repository or project. Think of it as a "system prompt" that is automatically injected into every Copilot interaction for that context, ensuring the AI behaves consistently with your team's standards and domain knowledge.

Personas are defined using simple markdown files placed in well-known locations within your repository. When Copilot detects these files, it incorporates their content into its reasoning process. This means you can instruct Copilot to follow specific coding conventions, prefer certain libraries, avoid deprecated patterns, or adopt a particular communication tone — all without modifying any code.

The power of personas lies in their composability. You can define a base persona for your organization, override or extend it at the repository level, and further specialize it for individual tasks. This layered approach ensures that Copilot behaves appropriately whether a developer is writing a React component, a Terraform module, or a database migration script.`,
        },
        {
          id: 'creating-instructions-file',
          title: 'Creating a Copilot Instructions File',
          content: `The primary way to define a persona is through the \`.github/copilot-instructions.md\` file at the root of your repository. This file is automatically picked up by GitHub Copilot and applied to all chat interactions and code completions within the repository. The content is written in plain markdown, making it easy to author, review, and version-control alongside your codebase.

A well-structured instructions file typically includes sections for general coding guidelines, language-specific rules, architectural patterns, and common pitfalls to avoid. You can reference your team's style guide, specify which frameworks and versions to target, and even include examples of preferred code patterns. The more specific and concrete your instructions, the better Copilot can align its suggestions with your expectations.

Keep the file focused and concise — extremely long instruction files can dilute the signal. Aim for clear, actionable directives rather than vague aspirations. Use bullet points for individual rules and include short code snippets to illustrate preferred patterns. Review and update the file as your project evolves, just like any other piece of documentation.`,
          code: {
            language: 'markdown',
            snippet: `# Copilot Instructions for MyApp

## General Guidelines
- Use TypeScript strict mode for all source files.
- Prefer functional components with React hooks over class components.
- All public functions must include JSDoc comments.
- Never use \`any\` type — prefer \`unknown\` and narrow with type guards.

## Architecture
- Follow the hexagonal architecture pattern (ports & adapters).
- Business logic lives in \`src/domain/\`, never in controllers or routes.
- Database access goes through repository interfaces, not direct ORM calls.

## Error Handling
- Use custom error classes extending \`AppError\` from \`src/errors/\`.
- Always return structured error responses: \`{ error: string, code: string }\`.
- Log errors with correlation IDs using the \`logger.error()\` utility.

## Testing
- Write tests using Vitest with \`describe\` / \`it\` blocks.
- Aim for >80% branch coverage on domain logic.
- Use \`msw\` for HTTP mocking, never mock \`fetch\` directly.

## Dependencies
- Preferred HTTP client: \`ky\` (not axios or node-fetch).
- State management: Zustand (not Redux).
- Date library: \`date-fns\` (not moment.js).`,
          },
          exercise: {
            prompt:
              'Create a `.github/copilot-instructions.md` file for one of your projects. Include at least five specific coding guidelines, your preferred libraries, and one code example showing a pattern you want Copilot to follow.',
            hint: 'Think about the last code review where you asked someone to change their approach — those are great candidates for Copilot instructions.',
          },
        },
        {
          id: 'specialized-agent-configs',
          title: 'Specialized Agent Configurations',
          content: `Beyond the repository-level instructions file, you can create specialized agent configurations that tailor Copilot's behavior for specific tasks or workflows. GitHub Copilot supports instruction files scoped to particular file patterns, directories, or programming languages, giving you fine-grained control over how the AI assists in different parts of your codebase.

The \`.github/copilot-instructions.md\` file handles repository-wide defaults, but you can also use VS Code's \`settings.json\` to configure additional instruction sets. The \`github.copilot.chat.codeGeneration.instructions\` setting accepts an array of instruction objects, each with a \`text\` field or a \`file\` reference. This lets you maintain multiple instruction documents and apply them contextually.

For organizations managing many repositories, you can create a shared instructions template at the organization level and distribute it via a \`.github\` repository. This special repository's \`.github/copilot-instructions.md\` file serves as the default for all repositories in the organization that do not have their own instructions file, providing a consistent baseline across your entire engineering team.`,
          code: {
            language: 'json',
            snippet: `// .vscode/settings.json — per-project Copilot configuration
{
  "github.copilot.chat.codeGeneration.instructions": [
    {
      "text": "Always use named exports. Prefer async/await over .then() chains."
    },
    {
      "file": ".github/copilot-instructions.md"
    },
    {
      "file": ".github/copilot-test-instructions.md"
    }
  ],
  "github.copilot.chat.testGeneration.instructions": [
    {
      "text": "Use Vitest, not Jest. Use describe/it blocks. Include edge cases."
    }
  ],
  "github.copilot.chat.reviewSelection.instructions": [
    {
      "text": "Focus on security, performance, and accessibility issues. Ignore style."
    }
  ]
}`,
          },
        },
        {
          id: 'multi-agent-workflows',
          title: 'Multi-Agent Workflows',
          content: `Multi-agent workflows involve orchestrating multiple specialized agents to tackle complex tasks that no single agent can handle efficiently on its own. In this model, each agent has a focused persona and a defined set of capabilities, and a coordinating layer routes sub-tasks to the appropriate agent based on the nature of the work.

For example, consider a release management workflow: a "changelog agent" scans recent commits and generates release notes, a "security agent" runs a vulnerability audit on the dependency tree, a "docs agent" updates API documentation based on code changes, and a "deploy agent" triggers the CI/CD pipeline when everything checks out. Each agent operates independently but contributes to a shared outcome.

GitHub Copilot's extensibility model supports this pattern through a combination of custom chat participants, GitHub Actions, and the Copilot API. You can define agent personas as separate instruction files, give each one access to specific tools, and compose them in a GitHub Actions workflow that calls each agent in sequence or in parallel. This approach brings the "microservices" philosophy to AI-assisted development — small, focused agents that are easier to build, test, and maintain than one monolithic assistant.

When designing multi-agent systems, establish clear boundaries between agents: define what each agent can and cannot do, how they pass context to one another, and how conflicts are resolved. Use structured output formats (like JSON) for inter-agent communication so that downstream agents can reliably parse upstream results.`,
          code: {
            language: 'markdown',
            snippet: `# Example: Multi-Agent Release Workflow

## Agent 1 — Changelog Generator
**Persona:** You are a changelog writer. Summarize each PR merged since
the last release tag into user-facing bullet points grouped by category
(Features, Fixes, Breaking Changes).

## Agent 2 — Security Auditor
**Persona:** You are a security auditor. Run \`npm audit\` and analyze
the results. Flag any high or critical vulnerabilities and suggest
remediation steps.

## Agent 3 — Documentation Updater
**Persona:** You are a docs maintainer. Compare the public API surface
of the current release with the previous one. Update the API reference
markdown files to reflect any new, changed, or removed endpoints.

## Orchestration (GitHub Actions)
\`\`\`yaml
jobs:
  release:
    steps:
      - uses: actions/checkout@v4
      - run: npx changelog-agent generate
      - run: npx security-agent audit
      - run: npx docs-agent update
      - run: gh release create v$VERSION --notes-file CHANGELOG.md
\`\`\``,
          },
          exercise: {
            prompt:
              'Design a multi-agent workflow for your project with at least three specialized agents. Write a brief persona description for each agent and sketch how they would coordinate using GitHub Actions or a similar orchestrator.',
            hint: 'Think about recurring manual steps in your release or review process — each one could become an agent.',
          },
        },
      ],
    },

    // ── Lesson 4: Skills & Reusable Workflows ───────────────────────────
    {
      id: 'skills-reusable-workflows',
      title: 'Skills & Reusable Workflows',
      description:
        'Define reusable skills that encapsulate common tasks, create shareable skill files, and invoke them across conversations and teams.',
      duration: '8 min',
      steps: [
        {
          id: 'what-are-skills',
          title: 'What Are Skills',
          content: `Skills are reusable, self-contained instruction sets that teach Copilot how to perform a specific task or follow a particular workflow. While persona instructions define general behavioral guidelines, skills are narrower and more procedural — they describe a concrete sequence of steps, expected inputs and outputs, and quality criteria for a single well-defined task.

Think of skills as "recipes" that Copilot can follow. A skill might describe how to create a new API endpoint in your framework, how to write a database migration, how to scaffold a React component with tests, or how to perform a specific type of code review. When a developer invokes a skill, Copilot receives the full skill definition as context and follows it step-by-step.

Skills are especially valuable in large organizations where consistency matters. Instead of relying on tribal knowledge or lengthy wiki pages that developers may not read, you encode your team's best practices directly into skill files that Copilot applies automatically. New team members get the benefit of institutional knowledge from their very first interaction with Copilot, and experienced developers save time on repetitive scaffolding and boilerplate tasks.`,
        },
        {
          id: 'creating-skill-files',
          title: 'Creating Skill Files',
          content: `Skill files are typically written in markdown or YAML and stored in a \`.github/copilot/\` directory within your repository. Each file defines a single skill with a clear title, description, trigger conditions, and step-by-step instructions. The format is flexible, but a consistent structure makes skills easier to discover, maintain, and share.

A well-designed skill file includes: a descriptive title, a summary of when to use the skill, any prerequisite context (files to read, tools to use), the detailed procedure, and examples of expected output. Including concrete examples is especially important because they give Copilot a template to follow, dramatically improving the quality and consistency of generated output.

You can organize skills into subdirectories by domain — for example, \`.github/copilot/api/\`, \`.github/copilot/testing/\`, and \`.github/copilot/infra/\`. This keeps the skill library manageable as it grows. Each skill should be self-contained: a developer should be able to read the file and understand exactly what the skill does without needing additional context.`,
          code: {
            language: 'markdown',
            snippet: `# Skill: Create REST API Endpoint

## Description
Scaffolds a new REST API endpoint following our hexagonal architecture pattern,
including the route handler, service layer, repository interface, and tests.

## When to Use
Use this skill when you need to add a new CRUD endpoint to the API.

## Prerequisites
- Know the resource name (e.g., "project", "invoice")
- Know the HTTP methods needed (GET, POST, PUT, DELETE)

## Steps
1. Create the domain model in \`src/domain/models/{resource}.ts\`
2. Define the repository interface in \`src/domain/ports/{resource}Repository.ts\`
3. Implement the repository in \`src/adapters/persistence/{resource}RepositoryImpl.ts\`
4. Create the service in \`src/domain/services/{resource}Service.ts\`
5. Add the route handler in \`src/adapters/http/routes/{resource}Routes.ts\`
6. Register the route in \`src/adapters/http/router.ts\`
7. Write integration tests in \`tests/integration/{resource}.test.ts\`

## Example Output
For resource "task":
- \`src/domain/models/task.ts\` — Task interface and validation schema
- \`src/domain/ports/taskRepository.ts\` — Repository interface
- \`src/adapters/persistence/taskRepositoryImpl.ts\` — Postgres implementation
- \`src/domain/services/taskService.ts\` — Business logic
- \`src/adapters/http/routes/taskRoutes.ts\` — Express route handlers
- \`tests/integration/task.test.ts\` — API integration tests`,
          },
          exercise: {
            prompt:
              'Create a skill file in `.github/copilot/skills/` that defines a step-by-step process for a common task in your project — such as adding a new database migration, creating a new UI component, or setting up a new microservice.',
            hint: 'Start by documenting the steps you follow manually today. Include file paths, naming conventions, and a concrete example of the expected output.',
          },
        },
        {
          id: 'invoking-skills',
          title: 'Invoking Skills in Conversations',
          content: `Once skill files are defined in your repository, you can invoke them in Copilot Chat by referencing the file or by describing the task that matches a skill's trigger conditions. The most direct approach is to attach the skill file as context using the \`#file\` reference syntax in Copilot Chat, which ensures the full skill definition is included in the conversation.

For example, if you have a skill at \`.github/copilot/skills/create-api-endpoint.md\`, you can type: \`#file:.github/copilot/skills/create-api-endpoint.md Create a new endpoint for the "invoice" resource\`. Copilot will read the skill file and follow its instructions using "invoice" as the resource name, generating all the files specified in the procedure.

You can also configure your \`.github/copilot-instructions.md\` to reference skills automatically. By including a line like "When asked to create an API endpoint, follow the procedure in .github/copilot/skills/create-api-endpoint.md", Copilot will know to consult the skill file whenever a matching request comes in. This reduces friction because developers do not need to remember exact file paths — they simply describe what they want, and the instructions route Copilot to the right skill.

For teams using the Copilot CLI or Copilot Workspace, skills can also be invoked programmatically. The Copilot API accepts a context parameter where you can inject skill definitions alongside the user prompt, enabling automated workflows that leverage your curated skill library.`,
          code: {
            language: 'typescript',
            snippet: `// Example: Programmatically invoking a skill via the Copilot API
import { readFileSync } from 'fs';

const skillContent = readFileSync(
  '.github/copilot/skills/create-api-endpoint.md',
  'utf-8'
);

const prompt = [
  {
    role: 'system',
    content: \`Follow this skill definition exactly:\\n\\n\${skillContent}\`,
  },
  {
    role: 'user',
    content: 'Create a new REST endpoint for the "invoice" resource with GET, POST, and DELETE methods.',
  },
];

// In Copilot Chat, the equivalent is:
// #file:.github/copilot/skills/create-api-endpoint.md
// Create a new REST endpoint for the "invoice" resource`,
          },
        },
        {
          id: 'sharing-skills-across-teams',
          title: 'Sharing Skills Across Teams',
          content: `Skills become even more powerful when shared across teams and repositories. GitHub provides several mechanisms for distributing skill files at scale, ensuring that best practices propagate consistently throughout your organization without requiring each team to reinvent the wheel.

The simplest sharing mechanism is the organization-level \`.github\` repository. Skill files placed in this repository's \`.github/copilot/\` directory serve as defaults for all repositories in the organization. Individual repositories can override or extend these shared skills by defining their own files with the same names, following the same inheritance pattern used by other GitHub configuration files like issue templates and workflow files.

For cross-organization sharing, you can publish skills as part of a Copilot extension or distribute them via a dedicated "skills library" repository that other teams fork or reference as a Git submodule. Some teams maintain a central skills registry — a simple JSON file listing available skills with their descriptions and file paths — that tooling can use to present a searchable catalog of skills to developers.

Governance matters when skills are shared widely. Establish an ownership model where each skill has a designated maintainer, a review process for changes, and versioning so that consumers can pin to stable versions. Treat skill files like code: review pull requests, write tests that validate skill outputs, and monitor usage metrics to identify which skills are most valuable and which need improvement.`,
          code: {
            language: 'yaml',
            snippet: `# .github/copilot/skills-registry.yml
# Central registry of available skills for the organization

skills:
  - id: create-api-endpoint
    title: Create REST API Endpoint
    path: .github/copilot/skills/create-api-endpoint.md
    owner: platform-team
    tags: [api, backend, scaffolding]

  - id: create-react-component
    title: Create React Component
    path: .github/copilot/skills/create-react-component.md
    owner: frontend-team
    tags: [react, frontend, ui]

  - id: database-migration
    title: Create Database Migration
    path: .github/copilot/skills/database-migration.md
    owner: data-team
    tags: [database, migration, postgres]

  - id: security-review
    title: Security Code Review
    path: .github/copilot/skills/security-review.md
    owner: security-team
    tags: [security, review, compliance]

  - id: incident-runbook
    title: Incident Response Runbook
    path: .github/copilot/skills/incident-runbook.md
    owner: sre-team
    tags: [ops, incident, runbook]`,
          },
          exercise: {
            prompt:
              'Set up a shared skills directory in your organization\'s `.github` repository. Create at least two skill files and a `skills-registry.yml` that catalogs them. Then test that a new repository in the organization inherits these skills.',
            hint: 'Create or use an existing `.github` repository in your org. Add a `.github/copilot/skills/` directory with your skill markdown files and a registry YAML at the root of that directory.',
          },
        },
      ],
    },
  ],
};
