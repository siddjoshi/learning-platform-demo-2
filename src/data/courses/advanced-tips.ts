import { Course } from '../../types/course';

export const advancedTipsCourse: Course = {
  id: 'advanced-tips',
  title: 'Advanced Tips & Enterprise Patterns',
  description:
    'Master advanced GitHub Copilot techniques including multi-model strategies, prompt engineering, custom chat modes, and enterprise governance. Learn how to optimize your AI-assisted workflow with precision prompts, configure organization-wide policies, and prepare your team for an AI-first development culture.',
  icon: '🎓',
  difficulty: 'Advanced',
  duration: '40 min',
  tags: ['advanced', 'best-practices', 'prompt-engineering', 'enterprise'],
  lessons: [
    // ── Lesson 1: Multi-Model Strategies ──────────────────────────────
    {
      id: 'multi-model-strategies',
      title: 'Multi-Model Strategies',
      description:
        'Learn how to choose the right model for each task and understand speed versus depth tradeoffs.',
      duration: '8 min',
      steps: [
        {
          id: 'understanding-available-models',
          title: 'Understanding Available Models',
          content: `GitHub Copilot gives you access to a family of large-language models, each with different strengths. GPT-4o is the default and provides a strong balance of speed and quality for everyday coding tasks. Claude 3.5 Sonnet excels at nuanced reasoning and longer context windows, making it ideal for refactoring or architecture discussions. Gemini models offer strong multi-modal capabilities when you need to reason about images or diagrams alongside code.

Understanding the characteristics of each model is the first step toward an intentional multi-model strategy. Rather than relying on a single default, advanced users switch models mid-conversation when the task changes—using a fast model for boilerplate and a deeper model for complex logic.

Key dimensions to evaluate include context window size, latency, reasoning depth, and cost. A model with a 200k-token context window can ingest an entire codebase summary, while a smaller but faster model is better suited for inline completions that need sub-second response times.`,
          code: {
            language: 'markdown',
            snippet: `## Model Comparison at a Glance

| Model            | Best For                        | Latency  | Context Window |
|------------------|---------------------------------|----------|----------------|
| GPT-4o           | General coding, completions     | Fast     | 128k tokens    |
| Claude Sonnet    | Deep reasoning, refactoring     | Medium   | 200k tokens    |
| Gemini 2.5 Pro   | Multi-modal, large context      | Medium   | 1M tokens      |
| GPT-4o Mini      | Quick edits, boilerplate        | Very fast| 128k tokens    |
| o3-mini          | Complex logic, math, algorithms | Slower   | 200k tokens    |`,
          },
        },
        {
          id: 'speed-vs-quality-tradeoffs',
          title: 'Speed vs Quality Tradeoffs',
          content: `Every model interaction sits on a spectrum between speed and depth. Inline completions—the grey ghost-text suggestions as you type—demand minimal latency, so a smaller, faster model is the right choice. On the other end, a Copilot Chat conversation where you ask "redesign this authentication flow" benefits from a model that takes a few extra seconds to reason carefully.

A practical rule of thumb: if you are waiting for a completion to appear character-by-character, optimize for speed. If you are reading a multi-paragraph answer, optimize for depth. GitHub Copilot lets you switch models per request in Chat, so you can alternate within a single session.

Consider measuring your own productivity impact. Track how often you accept suggestions from each model over a week. If a slower model produces suggestions you accept 90% of the time versus 60% for a faster one, the extra latency pays for itself in reduced editing.`,
          code: {
            language: 'typescript',
            snippet: `// Example: choosing models based on task complexity
interface TaskModelMapping {
  taskType: 'inline-completion' | 'chat-explanation' | 'refactor' | 'test-generation';
  recommendedModel: string;
  reason: string;
}

const modelStrategy: TaskModelMapping[] = [
  {
    taskType: 'inline-completion',
    recommendedModel: 'gpt-4o-mini',
    reason: 'Sub-second latency for real-time suggestions',
  },
  {
    taskType: 'chat-explanation',
    recommendedModel: 'gpt-4o',
    reason: 'Good balance of speed and explanation quality',
  },
  {
    taskType: 'refactor',
    recommendedModel: 'claude-sonnet',
    reason: 'Deep reasoning across large code spans',
  },
  {
    taskType: 'test-generation',
    recommendedModel: 'gpt-4o',
    reason: 'Strong pattern matching for test frameworks',
  },
];`,
          },
          exercise: {
            prompt:
              'Open Copilot Chat in VS Code, switch to a different model using the model picker, and ask it to explain a complex function in your codebase. Then switch to a faster model and ask for inline completion suggestions. Compare the results.',
            hint: 'Use the model selector dropdown at the bottom of the Copilot Chat panel to switch between models.',
          },
        },
        {
          id: 'model-selection-strategies',
          title: 'Model Selection Strategies for Different Tasks',
          content: `Beyond individual tasks, you can build a systematic model-selection strategy for your team. The idea is to map categories of work to recommended models so that every developer gets consistent, high-quality results without having to experiment each time.

For code review tasks, a model with strong reasoning like Claude Sonnet can catch subtle logic errors that a faster model might miss. For generating boilerplate—CRUD endpoints, data-transfer objects, test scaffolding—a faster model keeps you in flow. For security-sensitive analysis, you may want a model with a larger context window that can ingest your entire module and its dependencies.

Document these recommendations in your team wiki or a shared configuration file. This turns model selection from tribal knowledge into a repeatable process, and makes it easy to update when new models become available.`,
          code: {
            language: 'json',
            snippet: `{
  "teamModelStrategy": {
    "codeReview": {
      "model": "claude-sonnet",
      "rationale": "Better at catching logic errors and security issues"
    },
    "boilerplate": {
      "model": "gpt-4o-mini",
      "rationale": "Fast generation of repetitive patterns"
    },
    "architecture": {
      "model": "claude-sonnet",
      "rationale": "Deep reasoning for system design decisions"
    },
    "documentation": {
      "model": "gpt-4o",
      "rationale": "Strong natural language generation"
    },
    "debugging": {
      "model": "gpt-4o",
      "rationale": "Good balance of speed and analytical depth"
    }
  }
}`,
          },
        },
        {
          id: 'configuring-model-preferences',
          title: 'Configuring Model Preferences',
          content: `GitHub Copilot provides several ways to configure which models are used. In VS Code, you can set a default model for Copilot Chat in your user or workspace settings. Organization administrators can also manage model availability through the GitHub Copilot settings at the organization level, restricting which models are available to developers.

At the editor level, the \`github.copilot.chat.models\` setting lets you pin a preferred model. At the organization level, admins can enable or disable specific models through the Copilot policy settings on GitHub.com. This two-tier approach means individual developers can optimize their personal workflow while the organization maintains guardrails.

For teams using Copilot in the CLI or in GitHub.com, model selection is available per-conversation. The key is consistency: pick a strategy, document it, and revisit it quarterly as models evolve.`,
          code: {
            language: 'json',
            snippet: `// VS Code settings.json – user-level model preferences
{
  "github.copilot.chat.defaultModel": "gpt-4o",
  "github.copilot.advanced": {
    // Enable model switching in chat
    "modelSwitching": true
  },

  // Workspace-level override for a performance-critical project
  // Place in .vscode/settings.json
  "github.copilot.chat.defaultModel": "claude-sonnet"
}`,
          },
          exercise: {
            prompt:
              'Configure your VS Code settings to use a specific default model for Copilot Chat. Then create a workspace-level settings file in a project that overrides the default with a different model. Verify the model picker reflects your choice.',
            hint: 'Open Settings (Ctrl+,), search for "copilot model", and set the default. Then create or edit .vscode/settings.json in your project root.',
          },
        },
      ],
    },

    // ── Lesson 2: Prompt Engineering for Copilot ──────────────────────
    {
      id: 'prompt-engineering',
      title: 'Prompt Engineering for Copilot',
      description:
        'Write effective prompts, manage context deliberately, and apply advanced techniques like few-shot examples and chain-of-thought reasoning.',
      duration: '9 min',
      steps: [
        {
          id: 'principles-of-effective-prompting',
          title: 'Principles of Effective Prompting',
          content: `Effective prompting for GitHub Copilot follows a few core principles: be specific, provide context, state the desired output format, and iterate. Vague prompts like "make this better" rarely produce useful results. Instead, tell Copilot exactly what you want: "Refactor this function to use async/await instead of callbacks, preserving the existing error-handling behavior."

The RICE framework is a useful mental model for Copilot prompts: Role (what persona should Copilot adopt), Intent (what you want to achieve), Context (relevant background), and Expectation (what the output should look like). Even a single sentence that covers these four dimensions dramatically improves output quality.

Another key principle is progressive refinement. Start with a high-level prompt to get an initial draft, then follow up with targeted corrections. This iterative approach is faster than trying to write the perfect prompt on the first attempt, because you can steer the conversation based on what Copilot produces.`,
          code: {
            language: 'typescript',
            snippet: `// ❌ Vague prompt (comment-driven):
// fix this function

// ✅ Specific prompt with RICE framework:
// Role: You are a TypeScript performance expert.
// Intent: Optimize the database query in this function.
// Context: This runs on every API request and currently takes 200ms.
// Expectation: Reduce to under 50ms using batch queries and caching.

// In Copilot Chat, this translates to:
// "You are a TypeScript performance expert. Optimize the database
//  query in this function—it runs on every API request and takes
//  200ms. Use batch queries and a cache layer to get it under 50ms.
//  Return the refactored function with explanatory comments."`,
          },
        },
        {
          id: 'structuring-prompts-for-code-generation',
          title: 'Structuring Prompts for Code Generation',
          content: `When asking Copilot to generate code, structure your prompt so the model understands the inputs, outputs, constraints, and style. A well-structured prompt includes: (1) the function signature or interface you expect, (2) edge cases to handle, (3) the libraries or patterns to use, and (4) any performance or style requirements.

For inline completions, the surrounding code IS your prompt. Copilot reads the open file, imports, and neighboring files to infer intent. This means well-named variables, clear type annotations, and descriptive comments dramatically improve suggestion quality. A function called \`calculateMonthlyRevenue(orders: Order[]): number\` gives Copilot far more to work with than \`calc(data: any)\`.

In Copilot Chat, you can reference files and symbols explicitly using \`#file\`, \`#selection\`, or \`@workspace\`. This gives the model precise context rather than forcing it to guess. Combine these references with a clear instruction to get targeted, high-quality code generation.`,
          code: {
            language: 'typescript',
            snippet: `// Example: Well-structured prompt via comments for inline completion

interface PaginationOptions {
  page: number;
  pageSize: number;
  sortField: string;
  sortDirection: 'asc' | 'desc';
}

interface PaginatedResult<T> {
  items: T[];
  total: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * Fetches a paginated list of users from the database.
 * - Uses Prisma for the database query
 * - Applies sorting based on the provided options
 * - Returns a PaginatedResult with metadata
 * - Handles edge cases: page < 1 defaults to 1, pageSize clamped 1-100
 * - Throws if sortField is not a valid User column
 */
async function getUsers(
  options: PaginationOptions
): Promise<PaginatedResult<User>> {
  // Copilot will generate a high-quality implementation from here
}`,
          },
          exercise: {
            prompt:
              'Write a detailed comment block above an empty function that describes: the purpose, inputs, outputs, edge cases, and libraries to use. Then let Copilot generate the implementation from your comment. Compare the result to what you would have written manually.',
            hint: 'Try a function like "parseCSVToJSON" with specific requirements about header handling, delimiter options, and error cases.',
          },
        },
        {
          id: 'managing-context-windows',
          title: 'Managing Context Windows',
          content: `Every model has a finite context window—the total amount of text it can consider at once, including your prompt and the generated response. When the context fills up, older messages are dropped, which can cause Copilot to "forget" earlier instructions or code. Managing context deliberately is a critical advanced skill.

In Copilot Chat, keep conversations focused on a single topic. If you pivot from discussing database queries to UI styling, start a new chat thread. Each thread has its own context, and a focused thread keeps all relevant information within the window. Use the \`#file\` and \`#selection\` references to inject exactly the code you need rather than pasting large blocks of text manually.

For inline completions, Copilot automatically gathers context from open tabs and the current file. You can influence this by keeping relevant files open and closing irrelevant ones. If you are working on a React component, having the component's types file and a similar sibling component open gives Copilot excellent context to match your patterns.`,
          code: {
            language: 'typescript',
            snippet: `// Context management strategy in practice:

// 1. Use #file references to inject specific context
//    In Copilot Chat: "Using #file:src/types/user.ts and
//    #file:src/services/auth.ts, create a middleware that
//    validates JWT tokens and attaches the User to the request."

// 2. Use @workspace for broad codebase questions
//    "@workspace How is error handling done in this project?
//    Show me the pattern used in the API routes."

// 3. Keep conversations focused – start new threads for new topics
//    Thread 1: Database optimization
//    Thread 2: UI component design
//    Thread 3: CI/CD pipeline configuration

// 4. Use .github/copilot-instructions.md for persistent context
//    This file is automatically included in every Copilot interaction:

// .github/copilot-instructions.md example:
// - We use Prisma for database access
// - All API responses follow { data, error, meta } shape
// - Error codes are defined in src/constants/errors.ts
// - We use Zod for runtime validation`,
          },
        },
        {
          id: 'advanced-prompting-techniques',
          title: 'Advanced Techniques: Few-Shot & Chain-of-Thought',
          content: `Few-shot prompting means giving Copilot one or more examples of the input/output pattern you expect before asking it to generate new code. This is especially effective for data transformations, test generation, and pattern-heavy tasks. By showing Copilot two or three examples, you anchor it to your exact style and format.

Chain-of-thought (CoT) prompting asks the model to reason step-by-step before producing a final answer. In Copilot Chat, you can trigger this by saying "Think step-by-step" or "Explain your reasoning before writing the code." This is particularly valuable for algorithmic problems, complex business logic, or debugging sessions where you want Copilot to show its work.

Combining both techniques is powerful: provide a few examples (few-shot) and then ask Copilot to reason through a new case (CoT). This grounds the model in your patterns while encouraging careful analysis of the new scenario. The result is code that both matches your conventions and handles edge cases correctly.`,
          code: {
            language: 'typescript',
            snippet: `// Few-shot example: teach Copilot your API error format

// Example 1:
// Input: User not found
// Output:
const example1 = {
  error: { code: 'USER_NOT_FOUND', message: 'User not found', status: 404 },
};

// Example 2:
// Input: Invalid email format
// Output:
const example2 = {
  error: { code: 'INVALID_EMAIL', message: 'Invalid email format', status: 400 },
};

// Now Copilot can generate consistent errors:
// Input: Subscription expired
// Copilot produces:
const result = {
  error: { code: 'SUBSCRIPTION_EXPIRED', message: 'Subscription expired', status: 403 },
};

// ─── Chain-of-thought prompt (use in Copilot Chat) ───
// "I have a function that calculates shipping costs.
//  Think step-by-step:
//  1. What inputs do we need? (weight, dimensions, destination)
//  2. What business rules apply? (free over $50, surcharge for intl)
//  3. What edge cases exist? (zero weight, missing zip code)
//  4. Now write the function with these considerations."`,
          },
          exercise: {
            prompt:
              'In Copilot Chat, provide two examples of a data transformation (e.g., converting raw API responses to your app\'s internal format). Then ask Copilot to generate the transformation for a third, more complex API response. Evaluate whether it followed your pattern.',
            hint: 'Use a real API response shape from your project. The more realistic your examples, the better the few-shot pattern works.',
          },
        },
      ],
    },

    // ── Lesson 3: Custom Chat Modes ───────────────────────────────────
    {
      id: 'custom-chat-modes',
      title: 'Custom Chat Modes',
      description:
        'Create tailored interaction modes for specific tasks and share team-specific configurations across your organization.',
      duration: '8 min',
      steps: [
        {
          id: 'what-are-custom-chat-modes',
          title: 'What Are Custom Chat Modes?',
          content: `Custom chat modes let you define reusable personas and instruction sets for GitHub Copilot Chat. Instead of repeating the same preamble every conversation—"You are a senior backend engineer, follow our team conventions, use Prisma, always include error handling"—you package those instructions into a named mode that anyone on your team can activate with a single click.

A chat mode is essentially a system prompt plus configuration. It tells Copilot what role to play, what conventions to follow, which files or tools to reference, and how to format responses. You can think of it as a "preset" for Copilot Chat that adapts the assistant to a specific workflow.

Chat modes are stored as \`.chatmode\` files in your repository or in your user-level VS Code configuration. Repository-level modes are shared with the team through version control, ensuring everyone has access to the same tailored Copilot experience. This makes onboarding faster and outputs more consistent.`,
          code: {
            language: 'markdown',
            snippet: `# How Chat Modes Work

1. **Define** a .chatmode file with instructions and tool configuration
2. **Place** it in \`.github/chatmodes/\` (shared) or \`.vscode/chatmodes/\` (personal)
3. **Select** the mode from the chat mode picker in Copilot Chat
4. **Copilot** automatically applies the instructions to every message

## Built-in vs Custom Modes
- **Ask mode**: General Q&A, read-only analysis
- **Edit mode**: Proposes code changes with diffs
- **Agent mode**: Autonomous multi-step tasks with tool use
- **Custom modes**: Your team-specific presets built on top of these`,
          },
        },
        {
          id: 'creating-a-chat-mode-file',
          title: 'Creating a Chat Mode File',
          content: `A \`.chatmode\` file uses a simple markdown-based format with YAML front-matter. The front-matter defines metadata like the mode name, description, and which tools are available. The body contains the system prompt—the instructions Copilot follows throughout the conversation.

The tools section is particularly powerful. You can restrict a mode to only use certain tools (e.g., only terminal commands for a DevOps mode) or grant access to all tools for a fully autonomous agent mode. You can also reference specific files that should always be included in context, ensuring Copilot has the background it needs without the user remembering to attach files.

Start simple: create a mode for your most common workflow, test it for a few days, then iterate on the instructions based on the quality of Copilot's responses. The best chat modes are refined over multiple iterations, not perfected on the first draft.`,
          code: {
            language: 'markdown',
            snippet: `---
# .github/chatmodes/backend-engineer.chatmode
name: Backend Engineer
description: Senior backend engineer following our team conventions
tools:
  - codebase
  - terminal
  - githubRepo
---

You are a senior backend engineer working on our Node.js API.

## Conventions
- Use TypeScript strict mode
- All database access goes through Prisma (see prisma/schema.prisma)
- API responses follow the shape: { data, error, meta }
- Use Zod schemas for request validation
- Error handling: always catch and wrap in AppError class
- Logging: use the structured logger from src/lib/logger.ts

## Code Style
- Prefer async/await over callbacks or raw promises
- Use named exports, not default exports
- One class or major function per file
- Tests go in __tests__/ directories adjacent to source

## When generating code
1. Always include TypeScript types
2. Add JSDoc comments for public functions
3. Include error handling for all async operations
4. Reference existing patterns in the codebase`,
          },
          exercise: {
            prompt:
              'Create a .chatmode file for a common workflow in your project (e.g., "Frontend Developer", "Code Reviewer", or "DevOps Engineer"). Include at least 5 specific conventions and configure the appropriate tools. Save it in .github/chatmodes/ and test it in Copilot Chat.',
            hint: 'Start by listing the top 5 instructions you find yourself repeating in Copilot Chat conversations. Those become the core of your chat mode.',
          },
        },
        {
          id: 'team-specific-mode-configurations',
          title: 'Team-Specific Mode Configurations',
          content: `Different teams within an organization have different needs. A frontend team wants Copilot to think in React components and CSS modules; a data engineering team wants it to think in SQL and Spark jobs. Custom chat modes let each team codify their domain expertise into a reusable configuration.

Consider creating a suite of modes: one for code review that focuses on catching common bugs and enforcing team standards, one for documentation that generates consistent API docs, and one for onboarding that explains the codebase with extra detail and patience. Each mode encodes the team's collective knowledge, reducing the learning curve for new members.

Mode composition is another advanced pattern. You can create a base mode with organization-wide standards and then extend it with team-specific overlays. The base mode handles universal concerns like security practices and code style, while the team overlay adds domain-specific instructions.`,
          code: {
            language: 'markdown',
            snippet: `---
# .github/chatmodes/code-reviewer.chatmode
name: Code Reviewer
description: Strict code reviewer focused on quality and security
tools:
  - codebase
---

You are a meticulous code reviewer. Your job is to find bugs,
security issues, and maintainability concerns.

## Review Checklist
1. **Security**: SQL injection, XSS, auth bypass, secrets in code
2. **Error handling**: Are all error paths covered? Are errors logged?
3. **Types**: Are TypeScript types strict? Any use of \`any\`?
4. **Performance**: N+1 queries, missing indexes, unbounded loops
5. **Testing**: Are new code paths tested? Edge cases covered?
6. **Naming**: Are variables and functions descriptively named?

## Response Format
For each issue found:
- **Severity**: Critical / Warning / Suggestion
- **Location**: File and line reference
- **Issue**: Clear description of the problem
- **Fix**: Suggested code change

## Rules
- Do NOT comment on formatting (that is the linter's job)
- Do NOT suggest changes that are purely stylistic preference
- Focus on correctness, security, and maintainability
- If the code looks good, say so briefly`,
          },
        },
        {
          id: 'sharing-and-managing-modes',
          title: 'Sharing and Managing Modes Across an Organization',
          content: `To share chat modes across an organization, store them in a central repository or in each project's \`.github/chatmodes/\` directory. Version-controlling chat modes means they go through the same review process as code: changes are proposed via pull requests, reviewed by the team, and merged when approved.

For organization-wide modes, consider creating a dedicated repository (e.g., \`org-copilot-config\`) that contains shared chat modes, custom instructions, and documentation. Teams can reference or copy these into their own projects. This central repository becomes the single source of truth for how your organization uses Copilot.

Monitor and iterate on your modes over time. Collect feedback from developers: Which modes do they use most? Which instructions produce the best results? Update modes quarterly to reflect new libraries, patterns, and lessons learned. Treat chat modes as living documentation of your team's best practices.`,
          code: {
            language: 'bash',
            snippet: `# Repository structure for shared Copilot configuration
# org-copilot-config/
# ├── chatmodes/
# │   ├── backend-engineer.chatmode
# │   ├── frontend-developer.chatmode
# │   ├── code-reviewer.chatmode
# │   ├── devops-engineer.chatmode
# │   └── technical-writer.chatmode
# ├── instructions/
# │   └── copilot-instructions.md      # Base instructions for all repos
# ├── prompts/
# │   ├── code-review-checklist.md
# │   └── architecture-review.md
# └── README.md

# To use in a project, copy or symlink the modes:
cd your-project
mkdir -p .github/chatmodes

# Copy specific modes your team needs
cp ../org-copilot-config/chatmodes/backend-engineer.chatmode \\
   .github/chatmodes/

# Or symlink for auto-updates (if using monorepo)
ln -s ../../org-copilot-config/chatmodes/code-reviewer.chatmode \\
   .github/chatmodes/code-reviewer.chatmode

# Commit and push so the whole team gets the modes
git add .github/chatmodes/
git commit -m "Add shared Copilot chat modes"`,
          },
          exercise: {
            prompt:
              'Design a set of 3 chat modes for your organization: one for a developer persona, one for code review, and one for documentation. Write out the .chatmode files and organize them in .github/chatmodes/. Then have a teammate test one of the modes and provide feedback.',
            hint: 'Start with the code-reviewer mode from this lesson as a template and adapt the checklist to your team\'s actual code review standards.',
          },
        },
      ],
    },

    // ── Lesson 4: Enterprise Governance & Security ────────────────────
    {
      id: 'enterprise-governance',
      title: 'Enterprise Governance & Security',
      description:
        'Understand the Agent Control Plane, configure RBAC and permissions, set up audit logging, and enforce policies for Copilot at scale.',
      duration: '8 min',
      steps: [
        {
          id: 'agent-control-plane-overview',
          title: 'The Agent Control Plane Overview',
          content: `The Agent Control Plane is GitHub's centralized management layer for controlling how AI agents—including Copilot—operate within your organization. It provides administrators with visibility into what agents are doing, what tools they can access, and what policies govern their behavior.

At its core, the Agent Control Plane addresses three enterprise concerns: visibility (what is Copilot doing?), control (what should it be allowed to do?), and compliance (can we prove it followed the rules?). These map to audit logging, policy enforcement, and RBAC—the pillars of enterprise governance.

For organizations adopting Copilot at scale, the Agent Control Plane is the foundation that makes AI adoption safe and auditable. It lets security teams set guardrails without blocking developer productivity, striking the balance between innovation and governance that enterprises require.`,
          code: {
            language: 'markdown',
            snippet: `## Agent Control Plane – Key Components

### 1. Visibility Layer
- Real-time dashboard of Copilot usage across the org
- Metrics: suggestions accepted, chat sessions, agent invocations
- Per-team and per-repository breakdowns

### 2. Control Layer
- Model availability policies (which models can be used)
- Tool access policies (which MCP tools agents can invoke)
- Content exclusion rules (files/repos Copilot cannot read)
- IP and data residency controls

### 3. Compliance Layer
- Immutable audit logs for all Copilot interactions
- Integration with SIEM tools (Splunk, Sentinel, Datadog)
- Compliance reports for SOC 2, ISO 27001, HIPAA`,
          },
        },
        {
          id: 'configuring-rbac-and-permissions',
          title: 'Configuring RBAC and Permissions',
          content: `Role-Based Access Control (RBAC) for Copilot determines who can use which features and at what level. GitHub provides several tiers: individual seat assignment controls who has Copilot access at all, organization policies control feature availability, and enterprise policies set overarching guardrails.

At the organization level, administrators can configure policies for Copilot Chat, Copilot in the CLI, agent mode, and the coding agent. Each feature can be enabled, disabled, or set to "no policy" (inheriting from the enterprise level). This granularity lets you roll out features progressively—enabling Chat for everyone while restricting agent mode to senior engineers during an evaluation period.

Content exclusion is another critical RBAC mechanism. You can specify repositories or file patterns that Copilot should never read or reference. This protects sensitive code—such as cryptographic implementations, proprietary algorithms, or configuration files containing secrets—from being included in Copilot's context.`,
          code: {
            language: 'json',
            snippet: `// Example: Organization-level Copilot policy configuration
// Managed via GitHub.com → Organization → Settings → Copilot
{
  "organizationPolicies": {
    "copilot_chat_in_ide": "enabled",
    "copilot_chat_in_cli": "enabled",
    "copilot_agent_mode": "enabled",
    "copilot_coding_agent": "restricted_to_teams",
    "allowed_teams_for_coding_agent": [
      "platform-engineering",
      "senior-developers"
    ]
  },
  "contentExclusions": [
    {
      "repository": "org/secrets-manager",
      "paths": ["**/*"],
      "reason": "Contains cryptographic key material"
    },
    {
      "repository": "org/*",
      "paths": [
        "**/.env*",
        "**/secrets/**",
        "**/*.pem",
        "**/*.key"
      ],
      "reason": "Exclude secrets and certificates from all repos"
    }
  ],
  "modelPolicies": {
    "allowedModels": ["gpt-4o", "gpt-4o-mini", "claude-sonnet"],
    "defaultModel": "gpt-4o"
  }
}`,
          },
          exercise: {
            prompt:
              'Review your organization\'s current Copilot settings on GitHub.com. Identify at least 3 content exclusion rules you should add to protect sensitive files. Write them out in the content exclusion format and propose them to your security team.',
            hint: 'Check for .env files, private keys (.pem, .key), infrastructure-as-code secrets, and any proprietary algorithm implementations.',
          },
        },
        {
          id: 'audit-logging-and-compliance',
          title: 'Audit Logging and Compliance',
          content: `GitHub provides audit logs for Copilot activity at the enterprise and organization level. These logs record events like seat assignments, policy changes, and feature usage. For enterprises with compliance requirements, these logs are essential for demonstrating that AI tool usage is governed and monitored.

Audit logs can be streamed to external SIEM (Security Information and Event Management) systems for centralized monitoring. GitHub supports streaming to Amazon S3, Azure Blob Storage, Azure Event Hubs, Google Cloud Storage, Datadog, and Splunk. This integration lets your security operations team monitor Copilot activity alongside other security events in a single dashboard.

Key events to monitor include: new seat assignments (who gained Copilot access?), policy changes (who changed the rules?), content exclusion modifications (was sensitive data protection altered?), and usage anomalies (sudden spikes in agent mode usage that might indicate misuse). Setting up alerts on these events gives your security team proactive visibility.`,
          code: {
            language: 'bash',
            snippet: `# Query Copilot audit logs via the GitHub API
# List recent Copilot-related audit events for your org
gh api \\
  -H "Accept: application/vnd.github+json" \\
  "/orgs/{org}/audit-log?phrase=action:copilot" \\
  --jq '.[] | {
    timestamp: .created_at,
    action: .action,
    actor: .actor,
    details: .data
  }' | head -20

# Stream audit logs to your SIEM
# Configure in: Organization → Settings → Audit log → Log streaming
# Supported destinations:
#   - Amazon S3
#   - Azure Blob Storage
#   - Azure Event Hubs
#   - Google Cloud Storage
#   - Datadog
#   - Splunk

# Example: Monitor policy changes with a simple alert
gh api "/orgs/{org}/audit-log?phrase=action:copilot.policy_update" \\
  --jq '.[] | "\\(.created_at) - \\(.actor) changed: \\(.action)"'`,
          },
        },
        {
          id: 'policy-enforcement-strategies',
          title: 'Policy Enforcement Strategies',
          content: `Effective policy enforcement for Copilot combines technical controls with organizational processes. Technical controls include content exclusions, model restrictions, and tool access policies configured through the Agent Control Plane. Organizational processes include usage guidelines, training programs, and regular audits.

A layered approach works best. Layer 1: Enterprise-level policies set the floor—minimum security standards that apply everywhere. Layer 2: Organization-level policies add team-specific controls. Layer 3: Repository-level configurations (like \`.github/copilot-instructions.md\`) add project-specific context. This layered model mirrors how enterprises manage other security policies.

Document your Copilot governance policies in an accessible location—your internal wiki, a dedicated repository, or your security documentation. Include not just the rules but the rationale behind them. Developers who understand WHY a policy exists are far more likely to comply willingly than those who encounter unexplained restrictions.`,
          code: {
            language: 'json',
            snippet: `{
  "copilotGovernancePolicy": {
    "version": "1.0",
    "lastUpdated": "2025-01-15",

    "layer1_enterprise": {
      "description": "Applies to all organizations in the enterprise",
      "rules": [
        "Content exclusions for .env, secrets, and key files",
        "Audit log streaming to corporate SIEM required",
        "Only approved models may be used",
        "Copilot coding agent requires team-lead approval"
      ]
    },

    "layer2_organization": {
      "description": "Team-specific policies",
      "rules": [
        "Security team: agent mode disabled by default",
        "Platform team: all features enabled",
        "Junior developers: chat only for first 90 days"
      ]
    },

    "layer3_repository": {
      "description": "Project-specific configurations",
      "rules": [
        "Each repo must have .github/copilot-instructions.md",
        "Content exclusions for sensitive modules",
        "Custom chat modes for team conventions"
      ]
    },

    "reviewCadence": "Quarterly policy review with security team",
    "escalationPath": "security-team@company.com"
  }
}`,
          },
          exercise: {
            prompt:
              'Draft a three-layer Copilot governance policy for your organization. Define at least 3 rules for each layer (enterprise, organization, repository). Include the review cadence and escalation path. Share the draft with your security team for feedback.',
            hint: 'Start by listing your organization\'s top security concerns, then map each concern to a specific Copilot control mechanism.',
          },
        },
      ],
    },

    // ── Lesson 5: The Future of AI-Assisted Development ──────────────
    {
      id: 'future-of-ai-development',
      title: 'The Future of AI-Assisted Development',
      description:
        'Explore current trends, emerging capabilities, and how to prepare your team for an AI-first development culture.',
      duration: '7 min',
      steps: [
        {
          id: 'current-trends',
          title: 'Current Trends in AI-Assisted Development',
          content: `AI-assisted development has moved far beyond simple autocomplete. The current generation of tools—GitHub Copilot chief among them—operates across the entire software development lifecycle: planning, coding, testing, reviewing, documenting, and deploying. The trend is toward deeper integration at every stage, not just code generation.

Three major trends define the current landscape. First, multi-modal AI: models that understand not just code and text but also images, diagrams, and even voice. You can paste a screenshot of a UI design into Copilot Chat and get working component code. Second, agentic workflows: AI that can autonomously execute multi-step tasks, running terminal commands, reading files, and iterating on its own output. Third, context-aware assistance: AI that understands your entire codebase, your team's conventions, and the business domain, not just the single file you have open.

These trends compound each other. An agent that understands your codebase (context-aware), can reason about architecture diagrams (multi-modal), and can implement changes across multiple files (agentic) represents a fundamentally different tool than a line-by-line autocomplete engine.`,
          code: {
            language: 'typescript',
            snippet: `// The evolution of AI-assisted development
enum CopilotEra {
  // Era 1: Inline completions (2021-2022)
  // Single-line and multi-line code suggestions
  InlineCompletions = 'Tab to accept a code suggestion',

  // Era 2: Chat-based assistance (2023)
  // Conversational coding with context awareness
  ChatAssistance = 'Ask questions, explain code, generate tests',

  // Era 3: Agentic workflows (2024-2025)
  // Multi-step autonomous task execution
  AgenticWorkflows = 'Agent mode, coding agent, MCP tools',

  // Era 4: AI-native development (2025+)
  // AI integrated into every phase of the SDLC
  AINativeDevelopment = 'Planning, coding, testing, reviewing, deploying',
}

// Where we are today: transitioning from Era 3 to Era 4
// Key capabilities available NOW:
// - Agent mode in VS Code (multi-step edits with tool use)
// - Coding agent on GitHub (autonomous PR creation)
// - Copilot code review (AI-powered PR reviews)
// - MCP servers (extensible tool ecosystem)
// - Custom chat modes (team-specific AI personas)`,
          },
        },
        {
          id: 'emerging-capabilities',
          title: 'Emerging Capabilities and the Roadmap',
          content: `The roadmap for AI-assisted development points toward increasingly autonomous and integrated tools. GitHub continues to invest in making Copilot a true pair programmer that understands not just your code but your intent, your team's workflow, and your organization's standards.

Emerging capabilities include: deeper IDE integration where Copilot proactively suggests refactors when it detects code smells, project-level understanding where the AI maintains a mental model of your entire architecture, and workflow automation where Copilot can handle routine tasks like dependency updates, migration scripts, and boilerplate generation without human prompting.

On the model side, expect continued improvements in reasoning depth, context window sizes, and specialized capabilities. Models fine-tuned for specific programming languages or frameworks will produce more accurate suggestions. Multi-model orchestration—where different models handle different subtasks within a single workflow—will become standard, abstracting away model selection entirely.`,
          code: {
            language: 'typescript',
            snippet: `// Preparing for emerging capabilities

// 1. Invest in machine-readable documentation
//    AI tools work best when your project is well-documented.
//    These files make your codebase AI-ready:

const aiReadyDocumentation = [
  '.github/copilot-instructions.md',  // Copilot-specific guidance
  'ARCHITECTURE.md',                   // System design overview
  'CONTRIBUTING.md',                   // Development conventions
  'docs/api-reference.md',            // API documentation
  'docs/data-model.md',               // Database schema docs
  '.github/chatmodes/*.chatmode',     // Custom chat modes
];

// 2. Structure code for AI comprehension
//    Clear types, descriptive names, and modular architecture
//    help AI tools understand and modify your code correctly.

// 3. Automate what you can measure
//    Start with tasks that have clear success criteria:
const automationCandidates = [
  { task: 'Dependency updates', metric: 'Tests still pass' },
  { task: 'Code formatting', metric: 'Linter passes' },
  { task: 'Test generation', metric: 'Coverage increases' },
  { task: 'Documentation sync', metric: 'Docs match code' },
];`,
          },
          exercise: {
            prompt:
              'Audit your project for "AI readiness." Check if you have: copilot-instructions.md, an ARCHITECTURE.md, well-typed interfaces, and consistent naming conventions. Create a checklist of improvements and implement the top 3.',
            hint: 'Start with copilot-instructions.md—it has the highest impact-to-effort ratio since Copilot reads it automatically on every interaction.',
          },
        },
        {
          id: 'preparing-your-team',
          title: 'Preparing Your Team for AI Adoption',
          content: `Successful AI adoption is as much about people and process as it is about technology. Teams that thrive with Copilot share three characteristics: they invest in training, they establish clear guidelines, and they measure impact objectively.

Start with a structured onboarding program. Pair each developer with a "Copilot champion" who has experience with the tool and can demonstrate effective workflows. Run weekly tip-sharing sessions where team members present their best prompts, chat modes, and productivity wins. Create a shared document or Slack channel for collecting and distributing Copilot tips.

Set realistic expectations. Copilot accelerates experienced developers—it does not replace the need for software engineering fundamentals. Junior developers should use Copilot as a learning tool, not a crutch: always review and understand the generated code before accepting it. Establish a team norm that AI-generated code goes through the same review process as human-written code.`,
          code: {
            language: 'markdown',
            snippet: `## AI Adoption Playbook – 90-Day Plan

### Week 1-2: Foundation
- [ ] Assign Copilot seats to all team members
- [ ] Run a 2-hour kickoff workshop (live demo + Q&A)
- [ ] Create .github/copilot-instructions.md for each active repo
- [ ] Identify 2-3 "Copilot Champions" per team

### Week 3-4: Skill Building
- [ ] Daily 15-min "Copilot tip of the day" in standup
- [ ] Each developer completes the Copilot fundamentals course
- [ ] Champions create first custom chat modes for the team
- [ ] Collect baseline productivity metrics

### Month 2: Integration
- [ ] Roll out agent mode to senior developers
- [ ] Configure content exclusions and governance policies
- [ ] Run first AI-assisted code review sprint
- [ ] Weekly "prompt engineering" lunch-and-learn sessions

### Month 3: Optimization
- [ ] Analyze productivity metrics (cycle time, PR throughput)
- [ ] Refine chat modes based on team feedback
- [ ] Expand agent mode access based on Month 2 results
- [ ] Document lessons learned and update onboarding materials`,
          },
        },
        {
          id: 'building-ai-first-culture',
          title: 'Building an AI-First Development Culture',
          content: `An AI-first development culture means that reaching for AI assistance is the default, not the exception. It does not mean blindly accepting every suggestion—it means that developers habitually use AI to accelerate exploration, generation, review, and documentation, while applying their own judgment to the results.

Building this culture requires leadership buy-in, visible metrics, and continuous iteration. Leaders should model the behavior by using Copilot in their own work and sharing their experiences. Metrics should be transparent: show how Copilot impacts cycle time, code quality, and developer satisfaction. Celebrate wins—when a team ships a feature faster because of an effective chat mode, share that story.

Address resistance with empathy. Some developers worry AI will replace them; reassure them that Copilot is a force multiplier, not a replacement. Others worry about code quality; show them the audit logs and review processes that maintain standards. The goal is a team that sees AI as a natural part of their toolkit, like version control or CI/CD—indispensable once you have it, hard to imagine working without it.`,
          code: {
            language: 'typescript',
            snippet: `// Measuring AI adoption success – key metrics to track

interface AIAdoptionMetrics {
  // Productivity metrics
  cycleTime: {
    before: string;  // Average PR cycle time before Copilot
    after: string;   // Average PR cycle time after Copilot
    improvement: string;
  };

  // Quality metrics
  codeQuality: {
    bugRateChange: string;        // Change in bugs per release
    testCoverageChange: string;   // Change in test coverage
    prReviewTimeChange: string;   // Change in review turnaround
  };

  // Adoption metrics
  adoption: {
    activeUsers: number;          // Developers using Copilot weekly
    suggestionsAccepted: number;  // Weekly accepted suggestions
    chatSessionsPerDev: number;   // Average chat sessions per dev/week
    agentModeUsage: number;       // Agent mode invocations per week
  };

  // Satisfaction metrics
  satisfaction: {
    npsScore: number;             // Net Promoter Score for Copilot
    topBenefit: string;           // Most cited benefit in surveys
    topFrustration: string;       // Most cited frustration
  };
}

// Example results after 90 days:
const quarterlyReport: AIAdoptionMetrics = {
  cycleTime: {
    before: '4.2 days',
    after: '2.8 days',
    improvement: '33% reduction',
  },
  codeQuality: {
    bugRateChange: '-15% fewer bugs per release',
    testCoverageChange: '+12% coverage improvement',
    prReviewTimeChange: '-40% faster reviews with Copilot review',
  },
  adoption: {
    activeUsers: 47,
    suggestionsAccepted: 3200,
    chatSessionsPerDev: 18,
    agentModeUsage: 85,
  },
  satisfaction: {
    npsScore: 72,
    topBenefit: 'Faster boilerplate generation',
    topFrustration: 'Context window limits on large files',
  },
};`,
          },
          exercise: {
            prompt:
              'Create a one-page "AI-First Development" proposal for your team lead or engineering manager. Include: the business case (time savings, quality improvements), a 90-day adoption plan, governance guardrails, and how you will measure success. Use the metrics framework from this lesson.',
            hint: 'Focus on 2-3 concrete use cases from your current project where Copilot would save the most time. Quantify the potential savings based on your team\'s current cycle time and PR throughput.',
          },
        },
      ],
    },
  ],
};
