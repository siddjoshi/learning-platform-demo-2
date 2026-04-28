import { Course } from '../../types/course';

export const agentModeCourse: Course = {
  id: 'agent-mode',
  title: 'Copilot Agent Mode',
  description:
    'Discover how Agent Mode transforms Copilot from a reactive suggestion tool into an autonomous coding partner. Learn to delegate multi-step tasks, use test-driven workflows, and build features end-to-end with agent assistance.',
  icon: '🤖',
  difficulty: 'Intermediate',
  duration: '40 min',
  tags: ['agent', 'autonomous', 'multi-step'],
  lessons: [
    {
      id: 'what-is-agent-mode',
      title: 'What is Agent Mode?',
      description:
        'Understand the difference between reactive suggestions and autonomous agent execution, and how Copilot plans and executes multi-step tasks.',
      duration: '10 min',
      steps: [
        {
          id: 'reactive-vs-autonomous',
          title: 'Reactive Suggestions vs Autonomous Execution',
          content:
            'Traditional Copilot works reactively: you type code and it suggests completions. You are always in control, accepting or rejecting each suggestion one at a time. Agent Mode fundamentally changes this dynamic. Instead of reacting to your keystrokes, the agent takes a high-level goal and autonomously plans and executes the steps needed to achieve it.\n\nThink of the difference like this: regular Copilot is an autocomplete assistant that finishes your sentences, while Agent Mode is a junior developer who can take a task description and implement it end-to-end. You describe what you want — "Add form validation to the signup page" — and the agent figures out which files to edit, what code to write, and how to verify the changes work.\n\nAgent Mode is available in VS Code through the Copilot Chat panel. When you activate agent mode (by selecting the Agent option in the chat mode dropdown or using Ctrl+Shift+I and switching modes), your prompts are treated as goals rather than questions. The agent creates an internal plan, executes each step, and shows you the changes it is making in real time.',
        },
        {
          id: 'how-agent-plans',
          title: 'How the Agent Plans and Executes',
          content:
            'When you give Agent Mode a task, it goes through a planning phase before writing any code. The agent analyzes your codebase to understand the project structure, identifies which files need to be created or modified, and determines the order of operations. You can see this planning process in the chat output as the agent describes its approach.\n\nDuring execution, the agent performs multiple actions autonomously. It can read files to understand existing code, create new files, edit existing files, run terminal commands (like tests or builds), and iterate based on the results. If a test fails after the agent makes changes, it reads the error output and attempts to fix the issue automatically.\n\nThe agent works in a loop: plan, execute, verify, and iterate. This means it does not just write code and stop — it checks its own work. If it creates a new function and the TypeScript compiler reports a type error, the agent reads the error and fixes it. If unit tests fail, it analyzes the failure and adjusts the implementation. This self-correcting behavior is what makes agent mode so powerful for complex tasks.',
          code: {
            language: 'bash',
            snippet:
              '# Typical Agent Mode execution flow:\n# 1. User: "Add a dark mode toggle to the settings page"\n# 2. Agent plans:\n#    - Read current settings page component\n#    - Read existing theme configuration\n#    - Create a ThemeToggle component\n#    - Add toggle to settings page\n#    - Update theme context with dark mode styles\n#    - Run tests to verify\n# 3. Agent executes each step, showing diffs\n# 4. Agent runs tests, fixes any failures\n# 5. Agent presents final summary of changes',
          },
        },
        {
          id: 'when-to-use-agent',
          title: 'When to Use Agent Mode',
          content:
            'Agent Mode excels at tasks that span multiple files and require coordinated changes. Adding a new feature that needs a component, a service, type definitions, and tests is a perfect agent task. Refactoring a module to use a different pattern, migrating from one library to another, or implementing a complete CRUD flow are also excellent use cases.\n\nAgent Mode is less suited for quick, single-line changes where a regular inline suggestion is faster. It also requires careful review for security-sensitive code, complex business logic, or architectural decisions. The agent is a powerful tool, but you should always review its output before committing, especially for critical code paths.\n\nA good rule of thumb: if the task would take you more than 10 minutes to implement manually and involves touching 3 or more files, Agent Mode will likely save you significant time. For smaller tasks, stick with inline suggestions or Chat commands like /fix and /tests.',
          exercise: {
            prompt:
              'Think of a feature in your current project that spans multiple files. Write a clear, detailed prompt describing the feature as if you were assigning it to a junior developer. This prompt format is exactly what works best for Agent Mode.',
            hint: 'Include the expected behavior, which files or areas of the codebase are involved, and any constraints or patterns to follow.',
          },
        },
      ],
    },
    {
      id: 'multi-step-execution',
      title: 'Multi-Step Task Execution',
      description:
        'Learn to give Agent Mode complex goals and watch it edit files, run commands, and iterate until the task is complete.',
      duration: '10 min',
      steps: [
        {
          id: 'giving-clear-goals',
          title: 'Crafting Effective Agent Prompts',
          content:
            'The quality of Agent Mode output depends heavily on the quality of your prompt. A vague prompt like "improve the code" gives the agent too many possible interpretations. A specific prompt like "Refactor the UserService class to use the repository pattern, extracting database queries into a UserRepository class with methods for findById, findAll, create, update, and delete" gives the agent a clear target.\n\nEffective agent prompts include three elements: what to do, where to do it, and how it should work. Specifying constraints is also valuable — "Use the existing DatabaseConnection class for database access" or "Follow the same pattern as the existing ProductRepository." These constraints prevent the agent from introducing inconsistent patterns.\n\nYou can also provide acceptance criteria in your prompt. Telling the agent "The refactoring is complete when all existing tests still pass and the UserService no longer contains any direct SQL queries" gives it a clear definition of done that it can verify automatically.',
          code: {
            language: 'typescript',
            snippet:
              '// Example of a well-structured agent prompt:\n//\n// "Create a new NotificationService in src/services/notification.ts\n// that implements the following:\n//\n// 1. A NotificationService class with methods:\n//    - send(userId: string, message: string, type: NotificationType)\n//    - getUnread(userId: string): Notification[]\n//    - markAsRead(notificationId: string)\n//\n// 2. Define the Notification and NotificationType interfaces\n//    in src/types/notification.ts\n//\n// 3. Add unit tests in src/services/__tests__/notification.test.ts\n//    covering all three methods with at least 3 test cases each\n//\n// 4. Follow the same patterns used in src/services/user.ts\n//    for error handling and logging"',
          },
        },
        {
          id: 'watching-agent-work',
          title: 'Observing and Guiding the Agent',
          content:
            'Once you submit a prompt to Agent Mode, the chat panel becomes a live feed of the agent activity. You will see the agent describe its plan, then begin executing steps. For each file change, the agent shows a diff view so you can see exactly what code is being added, modified, or removed.\n\nThe agent may also run terminal commands such as compiling the code, running tests, or installing packages. Terminal output appears in the chat, and the agent analyzes the output to decide its next action. If a test fails, you will see the failure output followed by the agent explanation of what went wrong and what it will do to fix it.\n\nYou can intervene at any point during agent execution. If you see the agent going in the wrong direction, type a correction in the chat: "Stop — do not modify the auth middleware. Instead, create a new middleware for rate limiting." The agent reads your message and adjusts its approach. This ability to course-correct mid-execution makes Agent Mode a collaborative workflow rather than a fully autonomous one.',
          exercise: {
            prompt:
              'Activate Agent Mode and ask it to "Create a utility module at src/utils/dateHelpers.ts with functions for formatDate, parseDate, daysBetween, and isWeekend. Include full JSDoc documentation and a test file." Watch the agent work and note when it reads files, creates files, and runs commands.',
            hint: 'Switch to Agent Mode in the chat panel dropdown before typing your prompt. Watch the step-by-step execution in the chat output.',
          },
        },
        {
          id: 'iterative-refinement',
          title: 'Iterating on Agent Output',
          content:
            'After the agent completes its initial implementation, you can continue the conversation to refine the result. Common follow-up prompts include "Also add input validation to the create method," "Make the error messages more descriptive," or "Add a caching layer using the existing Redis client."\n\nThe agent remembers the full context of the conversation, so follow-up prompts can be concise. It knows which files it created and modified, what patterns it used, and what tests exist. This makes iterative refinement very efficient — you do not need to re-explain the project context each time.\n\nYou can also ask the agent to undo specific changes: "Revert the changes to config.ts but keep everything else." Or ask it to try a different approach: "The current implementation uses polling — refactor it to use WebSockets instead." The agent will adapt while preserving the parts of its work that you want to keep.',
          code: {
            language: 'typescript',
            snippet:
              '// Iterative refinement conversation example:\n//\n// Turn 1: "Create a caching middleware for Express"\n// Agent: Creates middleware with in-memory cache\n//\n// Turn 2: "Add TTL support with a default of 5 minutes"\n// Agent: Adds TTL parameter and expiration logic\n//\n// Turn 3: "Add cache invalidation by route pattern"\n// Agent: Adds invalidate(pattern) method\n//\n// Turn 4: "Write tests for all three features"\n// Agent: Creates comprehensive test suite\n//\n// Each turn builds on the previous work.',
          },
        },
      ],
    },
    {
      id: 'tdd-agent-mode',
      title: 'Test-Driven Development with Agent Mode',
      description:
        'Use Agent Mode to write tests first, then implement the code that makes them pass — the classic TDD workflow, accelerated by AI.',
      duration: '10 min',
      steps: [
        {
          id: 'tests-first-approach',
          title: 'Writing Tests First with the Agent',
          content:
            'Test-driven development (TDD) is a natural fit for Agent Mode because the agent can verify its own implementation against the tests. The workflow is: first, ask the agent to write tests for the feature you want to build. Review the tests to ensure they capture the correct behavior. Then ask the agent to write the implementation that makes all tests pass.\n\nStart with a prompt like: "Write tests for a ShoppingCart class that supports addItem, removeItem, getTotal, applyCoupon, and clearCart. The cart should handle quantity updates, prevent negative quantities, and apply percentage-based coupons. Do not write the implementation yet — just the tests."\n\nThe agent will generate a comprehensive test file with describe blocks for each method and test cases covering normal operations, edge cases, and error conditions. Review these tests carefully — they serve as the specification for your feature. Add any missing cases or adjust expectations before moving to implementation.',
          code: {
            language: 'typescript',
            snippet:
              '// Step 1: Agent generates tests first\nimport { describe, it, expect, beforeEach } from "vitest";\nimport { ShoppingCart, CartItem } from "../shopping-cart";\n\ndescribe("ShoppingCart", () => {\n  let cart: ShoppingCart;\n\n  beforeEach(() => {\n    cart = new ShoppingCart();\n  });\n\n  describe("addItem", () => {\n    it("adds a new item to the cart", () => {\n      cart.addItem({ id: "1", name: "Widget", price: 9.99, quantity: 1 });\n      expect(cart.items).toHaveLength(1);\n    });\n\n    it("increments quantity for existing items", () => {\n      cart.addItem({ id: "1", name: "Widget", price: 9.99, quantity: 1 });\n      cart.addItem({ id: "1", name: "Widget", price: 9.99, quantity: 2 });\n      expect(cart.items[0].quantity).toBe(3);\n    });\n  });\n\n  describe("getTotal", () => {\n    it("calculates total with multiple items", () => {\n      cart.addItem({ id: "1", name: "Widget", price: 10, quantity: 2 });\n      cart.addItem({ id: "2", name: "Gadget", price: 25, quantity: 1 });\n      expect(cart.getTotal()).toBe(45);\n    });\n  });\n});',
          },
          exercise: {
            prompt:
              'Ask Agent Mode to write tests for a PasswordValidator class with methods: isStrong (checks length, uppercase, lowercase, numbers, special chars), getStrength (returns "weak"/"medium"/"strong"), and getIssues (returns array of problems). Only generate tests, not the implementation.',
            hint: 'Be specific about the validation rules. For example: minimum 8 characters, at least one uppercase letter, one number, and one special character for a "strong" password.',
          },
        },
        {
          id: 'implement-to-pass',
          title: 'Implementing Code to Pass Tests',
          content:
            'Once you have reviewed and approved the test file, ask the agent to implement the code. The prompt is simple: "Now implement the ShoppingCart class in src/shopping-cart.ts so that all the tests pass." The agent reads the test file, understands the expected behavior from the assertions, and writes an implementation that satisfies every test case.\n\nDuring implementation, the agent runs the tests after writing the code. If any tests fail, it reads the failure output and adjusts the implementation. You can watch this red-green cycle in real time — initial tests fail (red), the agent writes code, some tests pass (partial green), the agent fixes remaining issues, and eventually all tests pass (green).\n\nThis workflow is powerful because the tests act as an unambiguous specification. The agent does not have to guess what you want — the test assertions define the exact expected behavior. This results in implementations that are more likely to be correct on the first try and are guaranteed to be testable.',
          code: {
            language: 'typescript',
            snippet:
              '// Step 2: Agent implements the class to pass tests\nexport interface CartItem {\n  id: string;\n  name: string;\n  price: number;\n  quantity: number;\n}\n\nexport class ShoppingCart {\n  private _items: CartItem[] = [];\n  private _coupon: number = 0;\n\n  get items(): CartItem[] {\n    return [...this._items];\n  }\n\n  addItem(item: CartItem): void {\n    const existing = this._items.find((i) => i.id === item.id);\n    if (existing) {\n      existing.quantity += item.quantity;\n    } else {\n      this._items.push({ ...item });\n    }\n  }\n\n  removeItem(itemId: string): void {\n    this._items = this._items.filter((i) => i.id !== itemId);\n  }\n\n  getTotal(): number {\n    const subtotal = this._items.reduce(\n      (sum, item) => sum + item.price * item.quantity, 0\n    );\n    return subtotal * (1 - this._coupon / 100);\n  }\n\n  applyCoupon(percent: number): void {\n    if (percent < 0 || percent > 100) throw new Error("Invalid coupon");\n    this._coupon = percent;\n  }\n\n  clearCart(): void {\n    this._items = [];\n    this._coupon = 0;\n  }\n}',
          },
        },
        {
          id: 'refactor-with-safety-net',
          title: 'Refactoring with a Test Safety Net',
          content:
            'With a comprehensive test suite in place, you can confidently ask the agent to refactor the implementation. The tests serve as a safety net that catches any regressions. This is the "refactor" step in the classic TDD red-green-refactor cycle.\n\nYou might ask the agent to optimize performance: "Refactor the cart to use a Map instead of an array for O(1) item lookups." Or improve the design: "Extract the coupon logic into a separate CouponService class." Or add new patterns: "Make the cart immutable — all methods should return a new ShoppingCart instead of mutating state."\n\nThe agent makes the requested changes and re-runs the tests after each modification. If refactoring breaks a test, the agent fixes the implementation until all tests pass again. This workflow lets you evolve your code with confidence, knowing that the behavior is preserved even as the internal structure changes.',
          code: {
            language: 'typescript',
            snippet:
              '// Step 3: Agent refactors — tests ensure correctness\n// Prompt: "Refactor ShoppingCart to use a Map for O(1) lookups"\n\nexport class ShoppingCart {\n  private _items: Map<string, CartItem> = new Map();\n  private _coupon: number = 0;\n\n  get items(): CartItem[] {\n    return Array.from(this._items.values());\n  }\n\n  addItem(item: CartItem): void {\n    const existing = this._items.get(item.id);\n    if (existing) {\n      existing.quantity += item.quantity;\n    } else {\n      this._items.set(item.id, { ...item });\n    }\n  }\n\n  removeItem(itemId: string): void {\n    this._items.delete(itemId);\n  }\n\n  getTotal(): number {\n    let subtotal = 0;\n    for (const item of this._items.values()) {\n      subtotal += item.price * item.quantity;\n    }\n    return subtotal * (1 - this._coupon / 100);\n  }\n\n  // All tests still pass after refactoring!\n}',
          },
        },
      ],
    },
    {
      id: 'real-world-scenario',
      title: 'Real-World Scenario: Building a REST API Endpoint',
      description:
        'Walk through a complete end-to-end workflow using Agent Mode to build a REST API endpoint from scratch.',
      duration: '10 min',
      steps: [
        {
          id: 'scenario-setup',
          title: 'Defining the Task',
          content:
            'In this scenario, you will use Agent Mode to build a complete REST API endpoint for a task management system. The endpoint should support creating, reading, updating, and deleting tasks. Each task has an id, title, description, status (todo/in-progress/done), priority (low/medium/high), and timestamps for creation and last update.\n\nBefore invoking the agent, think about what you want to include in your prompt. A well-defined prompt for this scenario includes the data model, the API routes, the expected request and response formats, and any business rules. For example, "Tasks cannot be deleted if their status is in-progress" or "Priority defaults to medium if not specified."\n\nThis type of comprehensive prompt gives the agent everything it needs to generate a complete, consistent implementation. The agent will create type definitions, route handlers, validation logic, tests, and potentially even database migration files depending on your project setup.',
          code: {
            language: 'typescript',
            snippet:
              '// Example agent prompt for this scenario:\n//\n// "Build a complete CRUD API for a task management system.\n//\n// Data model (define in src/types/task.ts):\n//   - id: string (UUID)\n//   - title: string (required, max 200 chars)\n//   - description: string (optional)\n//   - status: "todo" | "in-progress" | "done"\n//   - priority: "low" | "medium" | "high"\n//   - createdAt: Date\n//   - updatedAt: Date\n//\n// Routes (in src/routes/tasks.ts):\n//   GET    /api/tasks       - List all tasks (with filtering)\n//   GET    /api/tasks/:id   - Get single task\n//   POST   /api/tasks       - Create task\n//   PATCH  /api/tasks/:id   - Update task\n//   DELETE /api/tasks/:id   - Delete task\n//\n// Business rules:\n//   - Cannot delete in-progress tasks\n//   - Priority defaults to medium\n//   - Status defaults to todo\n//\n// Include validation, error handling, and tests."',
          },
        },
        {
          id: 'agent-builds-endpoint',
          title: 'Watching the Agent Build',
          content:
            'After submitting the prompt, the agent begins its work. First, it reads your existing project files to understand the technology stack, existing patterns, and project structure. It identifies that you are using Express with TypeScript and adapts its implementation accordingly.\n\nThe agent typically starts by creating the type definitions since other files depend on them. You will see it create src/types/task.ts with the Task interface and related types like CreateTaskInput and UpdateTaskInput. Then it moves to the route handlers, creating each CRUD endpoint with proper validation and error handling.\n\nAs the agent works, pay attention to the decisions it makes. Does it use the same error handling pattern as your other routes? Does it follow your naming conventions? If you spot something inconsistent, type a correction immediately. For example: "Use the ApiError class from src/errors instead of throwing plain Error objects." The agent will adjust and continue.',
          code: {
            language: 'typescript',
            snippet:
              '// Agent creates: src/types/task.ts\nexport interface Task {\n  id: string;\n  title: string;\n  description?: string;\n  status: "todo" | "in-progress" | "done";\n  priority: "low" | "medium" | "high";\n  createdAt: Date;\n  updatedAt: Date;\n}\n\nexport interface CreateTaskInput {\n  title: string;\n  description?: string;\n  status?: Task["status"];\n  priority?: Task["priority"];\n}\n\nexport interface UpdateTaskInput {\n  title?: string;\n  description?: string;\n  status?: Task["status"];\n  priority?: Task["priority"];\n}',
          },
        },
        {
          id: 'agent-tests-iterate',
          title: 'Testing and Iterating',
          content:
            'After creating the implementation files, the agent generates tests. It creates a test file that covers each endpoint with tests for successful operations, validation errors, business rule enforcement, and edge cases like non-existent task IDs.\n\nThe agent then runs the tests. If any fail — which is common on the first pass — it reads the error output and fixes the issues. You might see a cycle where the agent runs tests, encounters a type mismatch or missing import, fixes it, and runs tests again. This iterative process usually converges within two or three cycles.\n\nOnce all tests pass, the agent presents a summary of everything it created: the type definition file, the route handler file, any middleware or utility files, and the test file. Review each file carefully before accepting the changes. You can ask follow-up questions like "Add pagination to the GET /api/tasks endpoint" or "Add request logging middleware" to continue building on the foundation.',
          code: {
            language: 'typescript',
            snippet:
              '// Agent creates: src/routes/__tests__/tasks.test.ts\nimport { describe, it, expect, beforeEach } from "vitest";\nimport request from "supertest";\nimport { app } from "../../app";\n\ndescribe("Task API", () => {\n  describe("POST /api/tasks", () => {\n    it("creates a task with required fields", async () => {\n      const res = await request(app)\n        .post("/api/tasks")\n        .send({ title: "New Task" })\n        .expect(201);\n\n      expect(res.body.data.title).toBe("New Task");\n      expect(res.body.data.status).toBe("todo");\n      expect(res.body.data.priority).toBe("medium");\n    });\n\n    it("rejects tasks without a title", async () => {\n      await request(app)\n        .post("/api/tasks")\n        .send({ description: "No title" })\n        .expect(400);\n    });\n  });\n\n  describe("DELETE /api/tasks/:id", () => {\n    it("prevents deletion of in-progress tasks", async () => {\n      // Create and update task to in-progress, then try delete\n      const created = await request(app)\n        .post("/api/tasks")\n        .send({ title: "Active Task" });\n\n      await request(app)\n        .patch(`/api/tasks/${created.body.data.id}`)\n        .send({ status: "in-progress" });\n\n      await request(app)\n        .delete(`/api/tasks/${created.body.data.id}`)\n        .expect(409);\n    });\n  });\n});',
          },
          exercise: {
            prompt:
              'Use Agent Mode to build a complete CRUD API for a "notes" resource with fields: id, title, body, tags (string array), and createdAt. Include validation (title required, max 100 chars) and tests. Review the agent output and ask for at least one refinement.',
            hint: 'After the agent finishes, try asking: "Add a GET /api/notes/search?q=term endpoint that searches notes by title and body content."',
          },
        },
      ],
    },
  ],
};
