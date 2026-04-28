import { Course } from '../../types/course';

export const copilotWorkspaceCourse: Course = {
  id: 'copilot-workspace',
  title: 'Copilot Workspace & Vision',
  description:
    'Master GitHub Copilot Workspace for end-to-end issue-to-implementation workflows and learn how Copilot Vision transforms mockups and diagrams into working code. This advanced course covers multi-file planning, dependency-aware edits, image-to-code generation, and enterprise knowledge integration.',
  icon: '🏗️',
  difficulty: 'Advanced',
  duration: '45 min',
  tags: ['workspace', 'planning', 'multi-file', 'vision'],
  lessons: [
    // ── Lesson 1: Introduction to Copilot Workspace ──────────────────
    {
      id: 'intro-workspace',
      title: 'Introduction to Copilot Workspace',
      description:
        'Understand what Copilot Workspace is, why it matters, and how it creates an issue-to-implementation pipeline.',
      duration: '8 min',
      steps: [
        {
          id: 'what-is-workspace',
          title: 'What Is Copilot Workspace and Why It Matters',
          content: `GitHub Copilot Workspace is a development environment that transforms a GitHub issue into a fully implemented code change — plan, code edits, and pull request — without leaving your browser. Instead of switching between an issue tracker, an editor, and a terminal, you stay inside a single workflow that understands your repository's structure.

Why does this matter? Traditional development requires a developer to read an issue, mentally map the changes needed across files, make the edits, run tests, and open a PR. Copilot Workspace compresses that loop by analyzing the issue, proposing a plan of changes, generating the code, and letting you validate everything in one place. The result is dramatically shorter cycle times, especially for well-scoped issues.

Workspace is built on top of the same large-language-model backbone as Copilot Chat, but it adds a structured planning layer and deep repository awareness. It reads your file tree, existing tests, CI configuration, and coding conventions to produce changes that fit your project — not generic boilerplate.`,
          code: {
            language: 'markdown',
            snippet: `# Copilot Workspace at a Glance

| Capability            | Description                                  |
|-----------------------|----------------------------------------------|
| Issue Analysis        | Reads the issue body, labels, and comments   |
| Codebase Scanning     | Indexes your repo's file tree and symbols    |
| Plan Generation       | Proposes file-level changes in plain English  |
| Code Implementation   | Generates diffs for every planned change      |
| Validation            | Runs your existing CI checks before merging   |`,
          },
        },
        {
          id: 'issue-to-code-pipeline',
          title: 'The Issue-to-Code Pipeline Overview',
          content: `The Copilot Workspace pipeline has four main stages: Specification, Plan, Implementation, and Validation.

In the **Specification** stage, Workspace reads the GitHub issue and summarizes the intent — what needs to change and why. You can refine this summary if the AI misses nuance. In the **Plan** stage, it proposes which files to create, modify, or delete and describes each change in natural language. During **Implementation**, the plan is converted into concrete code diffs that you can review side-by-side. Finally, in **Validation**, you can run the repository's test suite and CI pipeline directly from the Workspace UI before opening a pull request.

Each stage is interactive: you can edit the specification, adjust the plan, modify the generated code, or re-run validation as many times as you need. This iterative loop gives you full control while still benefiting from AI-generated starting points.`,
          code: {
            language: 'bash',
            snippet: `# Conceptual pipeline (what Workspace does under the hood)
# 1. Parse issue
gh issue view 42 --json title,body,labels

# 2. Index repository
find . -name '*.ts' -o -name '*.tsx' | head -20

# 3. Generate plan (AI step)
# -> "Modify src/api/users.ts — add PATCH endpoint"
# -> "Create src/api/__tests__/users.patch.test.ts"

# 4. Apply edits & run tests
npm test`,
          },
          exercise: {
            prompt:
              'Open a GitHub repository you own, navigate to an existing issue, and click "Open in Workspace" (or imagine the flow). Write down the four pipeline stages and what you would expect Workspace to produce at each stage.',
            hint: 'The stages are Specification → Plan → Implementation → Validation. Think about what artifact each stage outputs.',
          },
        },
        {
          id: 'key-features',
          title: 'Key Features and Capabilities',
          content: `Copilot Workspace ships with several features designed for real-world development teams.

**Natural-language planning** lets you describe changes in English rather than code. The AI translates your intent into file-level operations. **Multi-file editing** means Workspace can touch dozens of files in a single session — adding a new API route, updating the corresponding tests, and adjusting the OpenAPI spec all at once. **Built-in terminal and preview** allow you to run commands, start dev servers, and see rendered output without leaving the Workspace tab.

**Branching and PR creation** are first-class actions: once you are satisfied, Workspace creates a branch, commits the changes, and opens a pull request with a detailed description auto-generated from the plan. **Session sharing** lets you send a Workspace session link to a teammate so they can review or continue your work.

Finally, Workspace respects your repository's **.github/copilot-instructions.md** file for custom instructions, so the generated code follows your team's conventions — naming patterns, preferred libraries, test frameworks, and more.`,
          code: {
            language: 'markdown',
            snippet: `<!-- .github/copilot-instructions.md (example) -->
# Project Conventions for Copilot

- Use \`camelCase\` for variables, \`PascalCase\` for types
- Prefer \`zod\` for runtime validation
- All API handlers must return \`{ data, error }\` shape
- Tests use Vitest, not Jest
- CSS modules over Tailwind in this project`,
          },
        },
        {
          id: 'getting-started',
          title: 'Getting Started with Workspace',
          content: `To start using Copilot Workspace, you need a GitHub account with a Copilot subscription (Individual, Business, or Enterprise). Workspace is accessed directly from the GitHub UI — look for the "Open in Workspace" button on any issue or pull request page.

When you open an issue in Workspace for the first time, the system indexes your repository. This indexing step is fast for small repos and may take a few seconds for larger mono-repos. Once indexed, Workspace presents the Specification panel where you confirm or edit its understanding of the issue.

A good starting point is a well-scoped issue with clear acceptance criteria. Issues that say "Add a /health endpoint that returns 200 OK with the current git SHA" convert beautifully because the intent, location, and expected behavior are all explicit. Vague issues like "Improve performance" will still produce a plan, but you will spend more time refining it.`,
          code: {
            language: 'typescript',
            snippet: `// Example: a well-scoped issue translates into a clear plan
// Issue: "Add GET /health that returns { status: 'ok', sha: GIT_SHA }"

// Workspace-generated file: src/routes/health.ts
import { Router, Request, Response } from 'express';

const router = Router();

router.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    sha: process.env.GIT_SHA ?? 'unknown',
    timestamp: new Date().toISOString(),
  });
});

export default router;`,
          },
          exercise: {
            prompt:
              'Create a new GitHub issue in a test repository titled "Add a /version endpoint". Include clear acceptance criteria (HTTP method, response shape, status code). Then open it in Copilot Workspace and observe the Specification stage.',
            hint: 'A good acceptance criteria example: "GET /version returns 200 with JSON { version: string } read from package.json".',
          },
        },
      ],
    },

    // ── Lesson 2: From Issue to Implementation Plan ──────────────────
    {
      id: 'issue-to-plan',
      title: 'From Issue to Implementation Plan',
      description:
        'Learn how Workspace scans your codebase, creates task plans, and lets you refine them before any code is generated.',
      duration: '10 min',
      steps: [
        {
          id: 'creating-issues',
          title: 'Creating an Issue for Workspace',
          content: `The quality of Workspace output is directly proportional to the quality of the issue you feed it. A great Workspace issue has three parts: **context** (what exists today), **intent** (what should change), and **criteria** (how to verify success).

Context helps the AI ground its plan in reality. For example, "Our Express API in src/api/ currently has GET and POST routes for /users" tells Workspace where to look. Intent states the desired outcome: "Add a PATCH /users/:id route that updates a user's profile fields." Criteria define the finish line: "Return 200 with the updated user object; return 404 if the user does not exist; add a Vitest test."

You can also attach labels (e.g., \`enhancement\`, \`bug\`) and reference other issues or PRs. Workspace uses these signals to adjust its plan — a bug-labeled issue will lean toward minimal, targeted fixes rather than refactors.`,
          code: {
            language: 'markdown',
            snippet: `<!-- Example GitHub Issue body optimized for Workspace -->

## Context
The user API lives in \`src/api/users.ts\` and uses Express + Prisma.
Current routes: GET /users, GET /users/:id, POST /users.

## Desired Change
Add a PATCH /users/:id endpoint that accepts a JSON body with
optional fields: \`name\`, \`email\`, \`avatarUrl\`.

## Acceptance Criteria
- [ ] Returns 200 with the updated user record
- [ ] Returns 404 with \`{ error: "User not found" }\` for unknown IDs
- [ ] Validates input with zod
- [ ] Vitest test in \`src/api/__tests__/users.patch.test.ts\``,
          },
          exercise: {
            prompt:
              'Write a GitHub issue body for the following feature: "Add pagination to the GET /products endpoint." Include Context, Desired Change, and Acceptance Criteria sections.',
            hint: 'Mention the current file path, the query parameters (page, limit), the response shape ({ data, total, page, pageSize }), and which test framework to use.',
          },
        },
        {
          id: 'codebase-analysis',
          title: 'How Workspace Analyzes Your Codebase',
          content: `When you open an issue in Workspace, the system performs a rapid analysis of your repository. It reads the file tree, identifies key entry points (like \`package.json\`, \`tsconfig.json\`, or \`Cargo.toml\`), and builds an internal map of symbols, imports, and module boundaries.

This analysis is what allows Workspace to know that your \`UserService\` class lives in \`src/services/user.service.ts\`, that it is imported by \`src/api/users.ts\`, and that changing its interface will require updating both files plus the associated test. Without this step, the AI would be guessing file locations and hoping for the best.

For mono-repos and large codebases, Workspace focuses on the files most relevant to the issue. It uses signals like file paths mentioned in the issue body, labels that map to code owners, and import graphs radiating from the files it identifies as central to the change. This targeted approach keeps plans focused and avoids unnecessary edits to unrelated areas.`,
          code: {
            language: 'json',
            snippet: `// Simplified view of what Workspace "sees" during analysis
{
  "repository": "acme/billing-api",
  "entry_points": [
    "package.json",
    "tsconfig.json",
    "src/index.ts"
  ],
  "relevant_files": [
    "src/api/users.ts",
    "src/services/user.service.ts",
    "src/models/user.model.ts",
    "src/api/__tests__/users.test.ts",
    "prisma/schema.prisma"
  ],
  "dependency_graph": {
    "src/api/users.ts": [
      "src/services/user.service.ts",
      "src/models/user.model.ts"
    ]
  }
}`,
          },
        },
        {
          id: 'understanding-plan',
          title: 'Understanding the Generated Plan',
          content: `After analysis, Workspace presents a plan — a list of files to create, modify, or delete, each annotated with a natural-language description of the intended change. Think of it as a structured commit message written before any code exists.

Each entry in the plan shows the file path, the operation (create / edit / delete), and a summary. For edits, Workspace may include pseudo-code or bullet points describing what will change inside the file. This is your opportunity to catch misunderstandings early: if Workspace proposes editing the wrong file or adding an unnecessary dependency, you can remove or adjust that plan entry before moving to implementation.

Plans are not set in stone. You can add new file entries, reorder operations, or rewrite descriptions. Workspace will regenerate the implementation to match whatever plan you approve. This two-phase approach — plan first, code second — mirrors best practices in software architecture and prevents wasted effort on code that misses the mark.`,
          code: {
            language: 'typescript',
            snippet: `// Example: what a Workspace plan entry looks like (conceptual)

interface PlanEntry {
  filePath: string;
  operation: 'create' | 'edit' | 'delete';
  description: string;
}

const examplePlan: PlanEntry[] = [
  {
    filePath: 'src/api/users.ts',
    operation: 'edit',
    description: 'Add PATCH /users/:id handler that validates input with zod, '
      + 'calls UserService.update(), and returns the updated user or 404.',
  },
  {
    filePath: 'src/services/user.service.ts',
    operation: 'edit',
    description: 'Add update(id, data) method using Prisma client.',
  },
  {
    filePath: 'src/api/__tests__/users.patch.test.ts',
    operation: 'create',
    description: 'Add Vitest tests for PATCH /users/:id (200 and 404 cases).',
  },
];`,
          },
        },
        {
          id: 'refining-plan',
          title: 'Refining and Approving the Plan',
          content: `Before Workspace generates any code, you have full editorial control over the plan. This is the most important step in the workflow because it is far cheaper to fix a plan than to fix generated code.

Common refinements include removing unnecessary files (Workspace sometimes over-scopes), adding files the AI missed (like updating an OpenAPI spec or a CHANGELOG), and tightening descriptions so the generated code is closer to what you want. You can also split a large plan into smaller increments and implement them one at a time.

Once the plan looks right, click "Implement" to move to the code-generation phase. Workspace will produce diffs for every file in the plan. If something is off, you can go back to the plan, adjust it, and re-implement — the loop is fast and non-destructive. This iterative refinement cycle is what makes Workspace practical for production codebases where precision matters.`,
          code: {
            language: 'markdown',
            snippet: `# Plan Refinement Checklist

- [ ] Every file in the plan is actually needed
- [ ] No important files are missing (tests, docs, configs)
- [ ] Descriptions are specific enough to guide code generation
- [ ] The order of operations makes sense (model before service, etc.)
- [ ] Scope is small enough for a single reviewable PR
- [ ] Issue acceptance criteria are fully covered by the plan`,
          },
          exercise: {
            prompt:
              'Given a Workspace plan that proposes editing 3 files for a "add email notifications" feature, list 2 files the plan might be missing and explain why they should be added.',
            hint: 'Think about configuration (e.g., email templates, environment variables for SMTP) and tests.',
          },
        },
      ],
    },

    // ── Lesson 3: Multi-File Editing & Dependencies ──────────────────
    {
      id: 'multi-file-editing',
      title: 'Multi-File Editing & Dependencies',
      description:
        'Manage cross-file changes, understand dependency resolution, and handle merge conflicts in Workspace sessions.',
      duration: '10 min',
      steps: [
        {
          id: 'multi-file-edits',
          title: 'How Workspace Handles Multi-File Edits',
          content: `Real-world features rarely live in a single file. Adding an API endpoint might touch the route handler, the service layer, the database model, the validation schema, the test file, and the API documentation. Copilot Workspace is designed for exactly this scenario — it proposes and implements changes across as many files as the plan requires, all in one session.

Workspace generates diffs for each file independently but in the context of the entire plan. This means the import statement added in \`src/api/users.ts\` will correctly reference the new function exported from \`src/services/user.service.ts\`, because both edits are planned together. The AI sees the full picture, not isolated snippets.

You can review each file's diff individually or in a combined view. The Workspace UI highlights cross-file references so you can trace how a new type defined in one file is consumed in another. This makes code review within Workspace significantly faster than reviewing raw diffs on a pull request page.`,
          code: {
            language: 'typescript',
            snippet: `// File 1: src/models/subscription.ts (new file)
export interface Subscription {
  id: string;
  userId: string;
  plan: 'free' | 'pro' | 'enterprise';
  expiresAt: Date;
}

// File 2: src/services/subscription.service.ts (new file)
import { Subscription } from '../models/subscription';
import { prisma } from '../lib/prisma';

export async function getSubscription(userId: string): Promise<Subscription | null> {
  return prisma.subscription.findUnique({ where: { userId } });
}

// File 3: src/api/subscriptions.ts (new file)
import { Router } from 'express';
import { getSubscription } from '../services/subscription.service';

const router = Router();
router.get('/subscriptions/:userId', async (req, res) => {
  const sub = await getSubscription(req.params.userId);
  if (!sub) return res.status(404).json({ error: 'Not found' });
  res.json({ data: sub });
});

export default router;`,
          },
        },
        {
          id: 'dependency-graph',
          title: 'Dependency Graph Analysis',
          content: `Before generating code, Workspace builds a dependency graph of the files it intends to modify. This graph ensures that edits are applied in a logically consistent order — types and interfaces are defined before they are referenced, shared utilities are updated before their consumers, and barrel exports (\`index.ts\` re-exports) are kept in sync.

The dependency graph also prevents circular-edit problems. If File A imports from File B and File B imports from File A, Workspace recognizes the cycle and plans edits that preserve the existing contract or refactors the cycle as part of the plan. You will see a warning in the plan view if Workspace detects a risky dependency pattern.

Understanding this graph helps you evaluate plans more effectively. If Workspace proposes editing a deeply-shared utility, you should check how many consumers exist and whether the change is backward-compatible. The plan view shows an "impact radius" for each file, indicating how many other files in the repo import from it.`,
          code: {
            language: 'typescript',
            snippet: `// Conceptual dependency graph Workspace might build
// for a feature that adds a "subscription" resource

type DepGraph = Record<string, string[]>;

const dependencyGraph: DepGraph = {
  // New or modified file         -> depends on
  'src/models/subscription.ts':   [],
  'src/services/subscription.service.ts': [
    'src/models/subscription.ts',
    'src/lib/prisma.ts',
  ],
  'src/api/subscriptions.ts': [
    'src/services/subscription.service.ts',
  ],
  'src/api/__tests__/subscriptions.test.ts': [
    'src/api/subscriptions.ts',
    'src/models/subscription.ts',
  ],
  'src/api/index.ts': [
    'src/api/subscriptions.ts',  // barrel re-export
  ],
};

// Workspace processes files in topological order:
// 1. models -> 2. services -> 3. routes -> 4. tests -> 5. barrel`,
          },
          exercise: {
            prompt:
              'Draw (or describe in text) the dependency graph for a feature that adds a "notifications" module with a model, a service, an API route, and a test file. Identify which file must be created first and which last.',
            hint: 'Start with the file that has zero dependencies (the model/interface) and end with the file that depends on everything else (the test).',
          },
        },
        {
          id: 'reviewing-cross-file',
          title: 'Reviewing Cross-File Changes',
          content: `Workspace provides a unified diff view that groups related changes together. When a new type is defined in one file and consumed in three others, the UI links those usages so you can verify consistency without jumping between tabs.

A practical review strategy is to start with the plan summary, then drill into the "anchor" file — the file that defines the core abstraction (a new model, a new service method). Verify that the type signature and behavior are correct there first. Then check the consumer files to make sure they use the new abstraction consistently. Finally, review the test file to confirm it covers the important paths.

Pay special attention to **barrel files** (like \`index.ts\`) and **configuration files** (like \`prisma/schema.prisma\` or route registration). These are easy to overlook but critical for the feature to actually work at runtime. Workspace usually handles them, but it is worth a quick check.`,
          code: {
            language: 'typescript',
            snippet: `// Review checklist — verify barrel exports are updated

// src/api/index.ts (before)
import healthRouter from './health';
import usersRouter from './users';

export const registerRoutes = (app: Express) => {
  app.use(healthRouter);
  app.use(usersRouter);
};

// src/api/index.ts (after — Workspace should add the new router)
import healthRouter from './health';
import usersRouter from './users';
import subscriptionsRouter from './subscriptions'; // ← new

export const registerRoutes = (app: Express) => {
  app.use(healthRouter);
  app.use(usersRouter);
  app.use(subscriptionsRouter); // ← new
};`,
          },
        },
        {
          id: 'merge-conflicts',
          title: 'Handling Merge Conflicts and Edge Cases',
          content: `Because Workspace operates on a snapshot of your repository at a point in time, merge conflicts can occur if the base branch changes while you are working. Workspace mitigates this by creating a dedicated branch and rebasing automatically when possible. If a conflict cannot be auto-resolved, the UI highlights the conflicting hunks and lets you resolve them manually — similar to the GitHub conflict editor but with AI-suggested resolutions.

Edge cases to watch for include: **stale locks** (another Workspace session edited the same file), **large generated files** (Workspace may truncate very long files), and **binary files** (images, compiled assets) which Workspace cannot edit. For binary assets, add a plan entry that describes the manual step and handle it outside Workspace.

A good practice is to keep Workspace sessions short-lived and focused on a single issue. If you find yourself working for more than 30 minutes in a single session, the scope may be too large — consider splitting the issue into smaller pieces and running separate Workspace sessions for each.`,
          code: {
            language: 'bash',
            snippet: `# If you need to resolve a Workspace branch conflict locally:

# 1. Fetch the Workspace branch
git fetch origin copilot-ws/issue-42

# 2. Check it out
git checkout copilot-ws/issue-42

# 3. Rebase onto the latest main
git rebase origin/main

# 4. Resolve any conflicts
# ... edit files ...
git add .
git rebase --continue

# 5. Push the resolved branch
git push --force-with-lease origin copilot-ws/issue-42`,
          },
          exercise: {
            prompt:
              'Describe a scenario where a Workspace session would produce a merge conflict. Then outline the steps you would take to resolve it, either in the Workspace UI or locally with git.',
            hint: 'Think about two developers working on the same file — one via Workspace and one via a regular branch — both merging into main.',
          },
        },
      ],
    },

    // ── Lesson 4: Copilot Vision ─────────────────────────────────────
    {
      id: 'copilot-vision',
      title: 'Copilot Vision',
      description:
        'Turn mockups, diagrams, and screenshots into working code using Copilot Vision\'s image-to-code capabilities.',
      duration: '9 min',
      steps: [
        {
          id: 'what-is-vision',
          title: 'What Is Copilot Vision',
          content: `Copilot Vision is a multimodal capability within GitHub Copilot that accepts images — screenshots, wireframes, whiteboard photos, UML diagrams — and uses them as context for code generation. Instead of describing a UI layout in words, you can paste a mockup directly into Copilot Chat or attach it to a Workspace session, and the AI will generate code that reproduces the visual design.

Under the hood, Vision uses a vision-language model that encodes the image into a representation the language model can reason about. It identifies UI elements (buttons, inputs, cards, navigation bars), spatial relationships (layout grids, alignment), and visual styling (colors, typography, spacing) and maps them to framework-specific components.

Vision works across frameworks — React, Vue, Svelte, plain HTML/CSS — and respects your project's existing component library. If your repo uses a design system like Shadcn UI or Material UI, Vision will reference those components rather than generating raw HTML. This dramatically reduces the gap between a designer's mockup and a developer's implementation.`,
          code: {
            language: 'typescript',
            snippet: `// What you might get when you paste a login-form mockup
// into Copilot Chat with Vision enabled:

import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export function LoginForm() {
  return (
    <Card className="w-[380px] mx-auto mt-20">
      <CardHeader>
        <h2 className="text-2xl font-bold text-center">Sign In</h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
        <Button className="w-full">Log In</Button>
      </CardContent>
    </Card>
  );
}`,
          },
        },
        {
          id: 'uploading-mockups',
          title: 'Uploading Mockups and Diagrams',
          content: `You can provide images to Copilot Vision in several ways depending on your workflow. In VS Code, open Copilot Chat (Ctrl+Shift+I or Cmd+Shift+I), click the attachment icon, and select an image file or paste a screenshot from your clipboard. In GitHub Copilot Chat on github.com, you can drag and drop images directly into the chat input.

For best results, use clean, high-contrast images. Wireframes with clearly labeled elements produce better code than blurry photos of a whiteboard (though Vision handles those surprisingly well). If your mockup is complex, consider breaking it into sections — upload the navigation bar separately from the main content area, then compose the pieces.

You should also provide textual context alongside the image. For example: "This is a dashboard page for our analytics app. We use React with Tailwind CSS. The sidebar is a shared component already at src/components/Sidebar.tsx." This helps Vision ground its output in your actual project rather than generating a standalone page.`,
          code: {
            language: 'markdown',
            snippet: `## Tips for uploading images to Copilot Vision

1. **Screenshots**: Use PNG or JPEG, at least 800px wide
2. **Wireframes**: Tools like Figma, Excalidraw, or Balsamiq work well
3. **Whiteboard photos**: Crop to the relevant area, increase contrast
4. **Diagrams**: UML class diagrams, ER diagrams, flow charts

### Example prompt alongside an image:

> Here is a wireframe for our settings page.
> - Framework: React + Tailwind CSS
> - Existing components: \`<PageHeader />\`, \`<Card />\`, \`<Toggle />\`
> - The form should use react-hook-form with zod validation
> - Generate the page component at src/pages/Settings.tsx`,
          },
          exercise: {
            prompt:
              'Find or sketch a simple wireframe of a "user profile card" (name, avatar, bio, edit button). Write the prompt you would provide alongside this image to Copilot Vision, specifying your framework, styling approach, and any existing components to reuse.',
            hint: 'Include the framework (e.g., React), styling (e.g., Tailwind), the file path for the output, and any existing components like <Avatar /> or <Button />.',
          },
        },
        {
          id: 'image-to-code',
          title: 'Image-to-Code Generation',
          content: `When Vision processes an image, it produces code that attempts to match both the structure and the visual appearance of the input. For UI mockups, this means generating component hierarchies, layout CSS (Flexbox or Grid), and placeholder content that mirrors the mockup's text and images.

The generated code is a starting point, not a finished product. Vision excels at getting the layout and component structure right — saving you 70-80% of the scaffolding work — but you will almost always need to refine spacing, colors, responsive breakpoints, and interactivity. The key is to iterate: generate, review, ask Vision to adjust specific parts, and repeat.

Vision also works beyond UI mockups. You can upload architecture diagrams to generate service boilerplate, ER diagrams to generate database schemas, or flowcharts to generate state machines. The principle is the same: the image provides the structure, and Vision translates it into the appropriate code representation.`,
          code: {
            language: 'typescript',
            snippet: `// Example: Vision generates a dashboard grid from a mockup

export function Dashboard() {
  return (
    <div className="grid grid-cols-12 gap-6 p-6">
      {/* Top stats row — 4 cards */}
      <StatsCard title="Revenue" value="$48,200" change="+12%" className="col-span-3" />
      <StatsCard title="Users" value="1,243" change="+3%" className="col-span-3" />
      <StatsCard title="Orders" value="842" change="-2%" className="col-span-3" />
      <StatsCard title="Conversion" value="3.2%" change="+0.4%" className="col-span-3" />

      {/* Main chart — takes 8 columns */}
      <div className="col-span-8 bg-white rounded-xl shadow p-4">
        <h3 className="text-lg font-semibold mb-4">Revenue Over Time</h3>
        <RevenueChart />
      </div>

      {/* Side panel — takes 4 columns */}
      <div className="col-span-4 bg-white rounded-xl shadow p-4">
        <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
        <RecentOrdersList />
      </div>
    </div>
  );
}`,
          },
        },
        {
          id: 'iterating-ui-code',
          title: 'Iterating on Generated UI Code',
          content: `The real power of Vision emerges during iteration. After the initial generation, you can take a screenshot of the rendered output, paste it back into Copilot Chat, and say "The spacing between the cards is too tight, and the header font should be larger." Vision will see the current state and produce targeted edits.

This screenshot-feedback loop mimics how designers and developers collaborate: the designer points at the screen and says "move this down, make that bigger," and the developer translates that into CSS changes. With Vision, you can be both roles — or a designer can provide annotated screenshots and a developer can feed them to Vision.

For more precise control, combine Vision with text instructions. For example: "Match this mockup, but use our existing \`<DataTable />\` component for the table section instead of a plain HTML table." This hybrid approach gives you the speed of image-to-code with the precision of explicit instructions. Remember to use your project's component library and design tokens so the generated code integrates seamlessly.`,
          code: {
            language: 'typescript',
            snippet: `// Iteration example: refining a Vision-generated component
// Original prompt: "Here's a mockup of a pricing card"
// Follow-up: "Make the CTA button gradient, add a 'Most Popular' badge to Pro"

interface PricingCardProps {
  tier: string;
  price: string;
  features: string[];
  popular?: boolean;
}

export function PricingCard({ tier, price, features, popular }: PricingCardProps) {
  return (
    <div className={\`relative rounded-2xl border p-6 \${
      popular ? 'border-indigo-500 shadow-lg' : 'border-gray-200'
    }\`}>
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2
          bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          Most Popular
        </span>
      )}
      <h3 className="text-xl font-bold">{tier}</h3>
      <p className="text-3xl font-extrabold mt-2">{price}<span className="text-sm text-gray-500">/mo</span></p>
      <ul className="mt-4 space-y-2">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <span className="text-green-500">✓</span> {f}
          </li>
        ))}
      </ul>
      <button className="mt-6 w-full py-2 rounded-lg font-semibold text-white
        bg-gradient-to-r from-indigo-500 to-purple-600
        hover:from-indigo-600 hover:to-purple-700 transition-all">
        Get Started
      </button>
    </div>
  );
}`,
          },
          exercise: {
            prompt:
              'Take a screenshot of any web page you use daily (or find one online). Paste it into Copilot Chat with Vision and ask it to recreate just the header/navigation section using your preferred framework. Compare the generated code with the original — what did Vision get right? What needed adjustment?',
            hint: 'Focus your comparison on layout structure (correct elements in the right order) vs. visual fidelity (exact colors, fonts, spacing). Vision is usually stronger on structure.',
          },
        },
      ],
    },

    // ── Lesson 5: Knowledge Integration for Enterprise ───────────────
    {
      id: 'enterprise-knowledge',
      title: 'Knowledge Integration for Enterprise',
      description:
        'Configure enterprise knowledge sources, custom instructions, and measure adoption impact across your organization.',
      duration: '8 min',
      steps: [
        {
          id: 'why-enterprise-knowledge',
          title: 'Why Enterprise Knowledge Matters',
          content: `Out of the box, Copilot is trained on public code and documentation. That is powerful, but enterprises have proprietary APIs, internal frameworks, coding standards, and domain-specific patterns that public training data cannot capture. Without access to this internal knowledge, Copilot may suggest patterns that are correct in general but wrong for your organization.

Enterprise knowledge integration bridges this gap. By indexing your internal documentation, style guides, architecture decision records (ADRs), and internal package APIs, Copilot can generate suggestions that align with your company's way of building software. For example, instead of suggesting \`fetch()\` for HTTP calls, it will suggest your internal \`apiClient.request()\` wrapper that handles auth tokens and retries automatically.

This is especially critical for large organizations where onboarding is slow and institutional knowledge lives in wikis, Confluence pages, and the heads of senior engineers. Knowledge integration democratizes that expertise — every developer gets suggestions informed by the collective wisdom of the organization.`,
          code: {
            language: 'typescript',
            snippet: `// Without enterprise knowledge — generic suggestion
const response = await fetch('/api/users', {
  headers: { 'Authorization': \`Bearer \${token}\` },
});

// With enterprise knowledge — uses your internal SDK
import { apiClient } from '@acme/internal-sdk';

const response = await apiClient.get('/users');
// apiClient automatically handles:
// - Auth token injection from session
// - Retry logic with exponential backoff
// - Request/response logging
// - Circuit breaker pattern`,
          },
        },
        {
          id: 'configuring-knowledge',
          title: 'Configuring Knowledge Sources',
          content: `GitHub Copilot allows organizations to index internal repositories, documentation sites, and knowledge bases so that suggestions are informed by proprietary context. Administrators can configure which repositories are included in the knowledge index through the organization's Copilot settings.

The primary mechanism is the **Copilot knowledge base** feature, available in Copilot Enterprise. You select repositories or documentation paths that should be indexed. Copilot then builds a searchable index of the code, README files, markdown documentation, and inline comments within those repositories. When a developer asks a question in Copilot Chat or works in Workspace, the system retrieves relevant context from this index to improve its responses.

You can also configure repository-level custom instructions via \`.github/copilot-instructions.md\`. This file is automatically included as context for every Copilot interaction within that repository. It is the simplest way to enforce project-specific conventions without any admin setup — just commit the file.`,
          code: {
            language: 'json',
            snippet: `// Organization-level Copilot settings (via GitHub UI or API)
// Navigate to: Organization Settings > Copilot > Knowledge

{
  "knowledge_bases": [
    {
      "name": "Internal SDK Docs",
      "description": "Documentation for @acme/internal-sdk",
      "repositories": [
        "acme/internal-sdk",
        "acme/internal-sdk-docs"
      ]
    },
    {
      "name": "Architecture Decision Records",
      "description": "ADRs for all product teams",
      "repositories": [
        "acme/architecture-adrs"
      ],
      "paths": ["docs/adrs/**/*.md"]
    },
    {
      "name": "API Standards",
      "description": "REST API design guidelines",
      "repositories": [
        "acme/api-standards"
      ]
    }
  ]
}`,
          },
          exercise: {
            prompt:
              'List 3 internal knowledge sources from your organization that would be most valuable to index for Copilot. For each, explain what kind of suggestions it would improve (e.g., API usage, testing patterns, deployment scripts).',
            hint: 'Think about the questions new team members ask most frequently — those answers are prime candidates for knowledge indexing.',
          },
        },
        {
          id: 'custom-instructions',
          title: 'Custom Instructions for Enterprise Context',
          content: `The \`.github/copilot-instructions.md\` file is the most direct way to steer Copilot's behavior within a repository. Every time Copilot generates a suggestion — in the editor, in Chat, or in Workspace — this file is included as system-level context. Think of it as a persistent prompt that shapes every interaction.

Effective instructions are specific and example-driven. Rather than saying "follow our coding standards," spell out the standards: "Use \`camelCase\` for variables, \`PascalCase\` for React components and types, and \`SCREAMING_SNAKE_CASE\` for constants. Always prefer named exports over default exports." The more concrete the instruction, the more consistently Copilot will follow it.

You can also include negative instructions — things Copilot should avoid. For example: "Never suggest \`any\` as a TypeScript type. Never use \`console.log\` for error handling — use our \`logger\` utility instead. Do not suggest deprecated APIs from v1 of our SDK." These guardrails prevent common mistakes that code review would otherwise need to catch.`,
          code: {
            language: 'markdown',
            snippet: `<!-- .github/copilot-instructions.md -->

# Copilot Instructions for acme/billing-api

## Language & Framework
- TypeScript 5.x with strict mode
- Express.js for HTTP, Prisma for ORM
- Vitest for testing, zod for validation

## Coding Standards
- Named exports only (no default exports)
- Use \`Result<T, E>\` pattern for error handling, not exceptions
- All API responses follow \`{ data: T } | { error: string }\` shape
- Prefer \`const\` assertions and branded types for IDs

## What to Avoid
- Never use \`any\` — use \`unknown\` and narrow
- Never use \`console.log\` — use \`@acme/logger\`
- Do not import from \`lodash\` — use native methods
- Do not suggest deprecated v1 SDK methods

## Internal Libraries
- HTTP client: \`@acme/api-client\` (auto-handles auth)
- Feature flags: \`@acme/flags\` (wraps LaunchDarkly)
- Metrics: \`@acme/metrics\` (wraps Datadog)`,
          },
        },
        {
          id: 'measuring-impact',
          title: 'Measuring Impact and Adoption',
          content: `Rolling out Copilot at enterprise scale requires measuring its impact to justify investment and guide improvements. GitHub provides a Copilot metrics API and dashboard that surface key adoption indicators: acceptance rate (what percentage of suggestions developers keep), active users, lines of code suggested vs. accepted, and usage by language and repository.

Beyond the built-in metrics, successful enterprises track business-level outcomes: time to first PR for new hires (does Copilot accelerate onboarding?), cycle time from issue creation to PR merge (does Workspace shorten delivery?), and developer satisfaction scores from surveys. These metrics tell a richer story than raw acceptance rates.

To drive adoption, create internal champions who demonstrate Copilot in team meetings, share tips in Slack channels, and contribute to the organization's \`copilot-instructions.md\` files. Adoption is a cultural change as much as a tooling change — developers need to see colleagues benefiting before they invest time in learning new workflows themselves. Regular "Copilot office hours" where teams share wins and ask questions can accelerate this cultural shift significantly.`,
          code: {
            language: 'bash',
            snippet: `# Query Copilot usage metrics via the GitHub API
# Requires org admin or Copilot metrics read permission

# Get Copilot usage summary for the last 28 days
gh api \\
  -H "Accept: application/vnd.github+json" \\
  /orgs/acme/copilot/usage \\
  --jq '{
    total_active_users: .total_active_users,
    total_engaged_users: .total_engaged_users,
    total_suggestions_count: .total_suggestions_count,
    total_acceptances_count: .total_acceptances_count,
    acceptance_rate: (
      (.total_acceptances_count / .total_suggestions_count) * 100
      | floor | tostring + "%"
    )
  }'

# Example output:
# {
#   "total_active_users": 342,
#   "total_engaged_users": 298,
#   "total_suggestions_count": 128400,
#   "total_acceptances_count": 41088,
#   "acceptance_rate": "32%"
# }`,
          },
          exercise: {
            prompt:
              'Design a simple Copilot adoption scorecard for your team with 4-5 metrics. For each metric, define what "good" looks like after 3 months of usage.',
            hint: 'Consider: acceptance rate (>25%), weekly active users (>80% of team), average PR cycle time reduction (>15%), developer satisfaction (NPS >40), and knowledge-base contribution rate.',
          },
        },
      ],
    },
  ],
};
