import { Course } from '../../types/course';

export const copilotChatCourse: Course = {
  id: 'copilot-chat',
  title: 'Mastering Copilot Chat',
  description:
    'Learn how to use Copilot Chat to ask questions about your code, generate tests, fix bugs, and document your projects. This course covers slash commands, context awareness, custom instructions, and practical exercises.',
  icon: '💬',
  difficulty: 'Beginner',
  duration: '45 min',
  tags: ['chat', 'slash-commands', 'context'],
  lessons: [
    {
      id: 'intro-to-chat',
      title: 'Introduction to Copilot Chat',
      description:
        'Open the Copilot Chat panel and learn how to ask questions about your codebase, get explanations, and request code generation.',
      duration: '8 min',
      steps: [
        {
          id: 'opening-chat-panel',
          title: 'Opening the Chat Panel',
          content:
            'Copilot Chat provides a conversational interface for interacting with GitHub Copilot. Unlike inline suggestions that appear as ghost text, Chat lets you have a back-and-forth dialogue where you ask questions and receive detailed responses with code blocks, explanations, and instructions.\n\nTo open Copilot Chat in VS Code, click the chat icon in the activity bar on the left side of the editor, or press Ctrl+Shift+I (Cmd+Shift+I on macOS). This opens a chat panel where you can type natural-language questions. The panel supports markdown formatting in responses, so you will see properly formatted code blocks, lists, and headings.\n\nCopilot Chat also supports an inline chat mode. Press Ctrl+I (Cmd+I on macOS) while your cursor is in the editor to open a small chat input directly in your code. This is useful for quick, context-specific questions like "what does this function do?" or "refactor this to use async/await." The inline chat can directly apply code changes to your file.',
        },
        {
          id: 'asking-questions',
          title: 'Asking Questions About Your Code',
          content:
            'You can ask Copilot Chat any question about your codebase and it will analyze the relevant files to provide an answer. Questions can range from high-level architecture queries like "How is authentication implemented in this project?" to specific code questions like "What does the transform function on line 42 do?"\n\nWhen you ask a question, Copilot looks at the currently open file, your selection, and any additional context you provide. If you select a block of code before asking a question, Copilot will focus its response on that specific selection. This is a powerful way to get targeted explanations.\n\nThe chat maintains conversation history within a session, so you can ask follow-up questions that reference previous answers. For example, you can ask "Explain this function," then follow up with "Now write unit tests for it" and Copilot will understand the context from the previous exchange.',
          code: {
            language: 'typescript',
            snippet:
              '// Select this function and ask Copilot Chat: "Explain what this does"\nasync function debounce<T extends (...args: unknown[]) => void>(\n  fn: T,\n  delay: number\n): (...args: Parameters<T>) => void {\n  let timeoutId: ReturnType<typeof setTimeout>;\n  return (...args: Parameters<T>) => {\n    clearTimeout(timeoutId);\n    timeoutId = setTimeout(() => fn(...args), delay);\n  };\n}',
          },
          exercise: {
            prompt:
              'Open a complex function in your codebase, select it, and ask Copilot Chat to explain it. Then ask a follow-up question about how to improve its error handling.',
            hint: 'Try selecting a function you wrote recently and ask "Explain this function and suggest improvements."',
          },
        },
        {
          id: 'code-generation-chat',
          title: 'Generating Code via Chat',
          content:
            'Beyond answering questions, Copilot Chat is a powerful code generation tool. You can describe what you need in plain language and receive complete implementations. For example, asking "Write a TypeScript function that validates a credit card number using the Luhn algorithm" will produce a ready-to-use function with proper typing.\n\nThe advantage of Chat over inline suggestions is that you can be much more specific about requirements. You can specify error handling behavior, edge cases, performance constraints, and return types all in your prompt. Chat also generates code with explanatory comments, making it easier to understand and verify the output.\n\nWhen Chat generates code, you will see "Insert at Cursor" and "Copy" buttons above the code block. Click "Insert at Cursor" to place the generated code directly into your active editor at the cursor position. You can also click "Apply in Editor" to have Copilot intelligently merge the generated code into your existing file.',
          code: {
            language: 'typescript',
            snippet:
              '// Ask Chat: "Write a function that validates credit card numbers\n// using the Luhn algorithm"\n\nfunction isValidCreditCard(cardNumber: string): boolean {\n  const digits = cardNumber.replace(/\\D/g, "");\n  if (digits.length < 13 || digits.length > 19) return false;\n\n  let sum = 0;\n  let isEven = false;\n\n  for (let i = digits.length - 1; i >= 0; i--) {\n    let digit = parseInt(digits[i], 10);\n    if (isEven) {\n      digit *= 2;\n      if (digit > 9) digit -= 9;\n    }\n    sum += digit;\n    isEven = !isEven;\n  }\n\n  return sum % 10 === 0;\n}',
          },
        },
      ],
    },
    {
      id: 'slash-commands',
      title: 'Slash Commands Deep Dive',
      description:
        'Master the built-in slash commands that provide structured interactions for explaining, fixing, testing, and documenting code.',
      duration: '10 min',
      steps: [
        {
          id: 'explain-command',
          title: 'The /explain Command',
          content:
            'The /explain command asks Copilot to provide a detailed explanation of selected code. Select a block of code in your editor, open Chat, and type /explain. Copilot will break down the code line by line or section by section, explaining the purpose, logic, and any patterns used.\n\nThis command is invaluable when onboarding to a new codebase or reviewing unfamiliar code written by teammates. Instead of spending time tracing through complex logic manually, you can get an instant walkthrough that covers what the code does, why certain patterns are used, and what the expected inputs and outputs are.\n\nThe /explain command also works well with regular expressions, SQL queries, and configuration files — areas where code can be particularly opaque. For instance, selecting a complex regex and running /explain will produce a human-readable description of what each part of the pattern matches.',
          code: {
            language: 'typescript',
            snippet:
              '// Select this code and type /explain in Copilot Chat\nconst memoize = <T extends (...args: string[]) => unknown>(fn: T): T => {\n  const cache = new Map<string, unknown>();\n  return ((...args: string[]) => {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key);\n    const result = fn(...args);\n    cache.set(key, result);\n    return result;\n  }) as T;\n};\n\n// Copilot will explain:\n// - Generic type parameter T\n// - Map-based caching strategy\n// - JSON.stringify for cache key generation\n// - The type assertion at the end',
          },
        },
        {
          id: 'fix-command',
          title: 'The /fix Command',
          content:
            'The /fix command analyzes selected code for bugs, issues, or anti-patterns and suggests corrections. Select code that is producing an error or behaving unexpectedly, type /fix in Chat, and Copilot will identify the problem and provide a corrected version.\n\nThis command is especially useful when you have a failing test or a runtime error. You can paste the error message along with /fix to give Copilot additional context about what is going wrong. For example: "/fix — this function throws TypeError: Cannot read property of undefined when the input array is empty."\n\nThe fix command looks beyond simple syntax errors. It can identify logical bugs, off-by-one errors, missing null checks, incorrect type assertions, and even concurrency issues. It provides both the corrected code and an explanation of what was wrong, helping you learn from the mistake.',
          code: {
            language: 'typescript',
            snippet:
              '// Select this buggy code and type /fix in Chat\nfunction findAverage(numbers: number[]): number {\n  let sum = 0;\n  for (let i = 0; i <= numbers.length; i++) {  // Bug: off-by-one\n    sum += numbers[i];  // Bug: accesses undefined element\n  }\n  return sum / numbers.length;  // Bug: division by zero if empty\n}\n\n// Copilot will fix all three bugs:\nfunction findAverage(numbers: number[]): number {\n  if (numbers.length === 0) return 0;\n  let sum = 0;\n  for (let i = 0; i < numbers.length; i++) {\n    sum += numbers[i];\n  }\n  return sum / numbers.length;\n}',
          },
          exercise: {
            prompt:
              'Write a function with an intentional bug (such as an off-by-one error or missing null check). Select it and use /fix to see if Copilot identifies and corrects the issue.',
            hint: 'Try writing a function that accesses array elements without checking if the array is empty first.',
          },
        },
        {
          id: 'tests-command',
          title: 'The /tests Command',
          content:
            'The /tests command generates unit tests for the selected code. Select a function or class, type /tests in Chat, and Copilot will generate a comprehensive test suite covering typical cases, edge cases, and error scenarios. The generated tests will use the testing framework detected in your project.\n\nCopilot is remarkably good at identifying edge cases you might miss. For a string processing function, it might generate tests for empty strings, strings with special characters, very long strings, and unicode content. For numerical functions, it tests zero, negative numbers, very large values, and floating-point precision issues.\n\nThe generated tests follow your project conventions when possible. If Copilot detects that you use Jest with describe/it blocks, it generates tests in that style. If you use Vitest, Mocha, or another framework, it adapts accordingly. You can also specify the framework explicitly in your prompt: "/tests using Vitest with describe/it syntax."',
          code: {
            language: 'typescript',
            snippet:
              '// Select this function and type /tests\nfunction isPalindrome(str: string): boolean {\n  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");\n  return cleaned === cleaned.split("").reverse().join("");\n}\n\n// Copilot generates tests like:\nimport { describe, it, expect } from "vitest";\n\ndescribe("isPalindrome", () => {\n  it("returns true for a simple palindrome", () => {\n    expect(isPalindrome("racecar")).toBe(true);\n  });\n\n  it("returns true ignoring case and spaces", () => {\n    expect(isPalindrome("A man a plan a canal Panama")).toBe(true);\n  });\n\n  it("returns false for non-palindromes", () => {\n    expect(isPalindrome("hello")).toBe(false);\n  });\n\n  it("handles empty strings", () => {\n    expect(isPalindrome("")).toBe(true);\n  });\n});',
          },
        },
        {
          id: 'doc-command',
          title: 'The /doc Command',
          content:
            'The /doc command generates documentation for the selected code. Select a function, class, or module and type /doc. Copilot will produce JSDoc, TSDoc, or language-appropriate documentation comments with parameter descriptions, return types, examples, and thrown exceptions.\n\nGood documentation is one of the most time-consuming parts of software development, and /doc dramatically accelerates it. The generated documentation is not just a template — Copilot reads the implementation to produce accurate descriptions of what each parameter does and what the function returns.\n\nYou can customize the documentation style by adding instructions to your prompt. For example, "/doc with examples and @throws annotations" or "/doc in Javadoc format." The command works for individual functions, entire classes, and even module-level documentation that describes the purpose of a file.',
          code: {
            language: 'typescript',
            snippet:
              '// Select this function and type /doc\nfunction retry<T>(\n  fn: () => Promise<T>,\n  maxAttempts: number,\n  delayMs: number\n): Promise<T> {\n  return new Promise((resolve, reject) => {\n    let attempts = 0;\n    const attempt = async () => {\n      try {\n        resolve(await fn());\n      } catch (err) {\n        attempts++;\n        if (attempts >= maxAttempts) reject(err);\n        else setTimeout(attempt, delayMs);\n      }\n    };\n    attempt();\n  });\n}\n\n// Copilot generates:\n/**\n * Retries an async function up to a maximum number of attempts.\n * @param fn - The async function to execute\n * @param maxAttempts - Maximum number of retry attempts\n * @param delayMs - Delay in milliseconds between retries\n * @returns The resolved value of the function\n * @throws The last error if all attempts are exhausted\n * @example\n * const data = await retry(() => fetchAPI("/users"), 3, 1000);\n */',
          },
          exercise: {
            prompt:
              'Select a function in your project that lacks documentation. Use /doc to generate documentation, then review and refine the generated comments to match your team standards.',
            hint: 'Pick a function with multiple parameters and a non-obvious return type for the most useful documentation.',
          },
        },
      ],
    },
    {
      id: 'context-awareness',
      title: 'Context Awareness & @workspace',
      description:
        'Learn how Copilot Chat uses project context and how to leverage @workspace for project-wide queries.',
      duration: '10 min',
      steps: [
        {
          id: 'how-context-works',
          title: 'How Copilot Chat Gathers Context',
          content:
            'Copilot Chat uses multiple context sources to understand your question. The primary sources are the currently active file in your editor, any selected code, and the conversation history. When you ask a question, Copilot combines these sources with its general programming knowledge to generate a relevant response.\n\nContext is critical for answer quality. A question like "How does the auth middleware work?" produces much better results when you have the auth middleware file open in your editor. Copilot can then reference the actual implementation rather than providing generic guidance.\n\nYou can also manually add context to your questions by using file references. In VS Code, type # in the chat input to see a list of files you can attach as context. Selecting a file includes its content in the context sent to Copilot, even if the file is not currently open. This is a powerful way to ask questions about specific files without navigating to them.',
          code: {
            language: 'typescript',
            snippet:
              '// Example chat prompts with context:\n\n// 1. With active file as context (automatic)\n// "What does this middleware do?"\n\n// 2. With file reference (manual)\n// "#file:src/middleware/auth.ts What authentication\n//  strategy does this use?"\n\n// 3. With selection as context\n// Select code, then ask: "Is there a race condition here?"',
          },
        },
        {
          id: 'workspace-scope',
          title: 'Using @workspace for Project-Wide Queries',
          content:
            'The @workspace chat participant extends Copilot context to your entire project. When you prefix a question with @workspace, Copilot indexes and searches across all files in your workspace to find relevant code, then uses that code as context for its response.\n\nThis is incredibly useful for codebase-wide questions. Asking "@workspace How are API errors handled in this project?" causes Copilot to search for error handling patterns across your entire codebase, then synthesize an answer that references the actual files and patterns used. Without @workspace, Copilot would only see the current file.\n\n@workspace queries work well for understanding architecture, finding usage patterns, and locating implementations. Questions like "@workspace Where is the database connection configured?", "@workspace What components use the UserContext?", and "@workspace Show me all the API routes" leverage the full project index to provide comprehensive answers.',
          code: {
            language: 'bash',
            snippet:
              '# Example @workspace queries you can type in Copilot Chat:\n\n# Architecture understanding\n# "@workspace How is the project structured? What are the main modules?"\n\n# Finding implementations\n# "@workspace Where is the payment processing logic implemented?"\n\n# Understanding patterns\n# "@workspace What design patterns are used in the service layer?"\n\n# Dependency analysis\n# "@workspace Which files import from the utils/validation module?"',
          },
          exercise: {
            prompt:
              'Use @workspace to ask Copilot Chat "What testing patterns are used in this project?" and then follow up with "Which areas of the codebase have the least test coverage?"',
            hint: 'The @workspace prefix must come before your question. Copilot will search across all project files to answer.',
          },
        },
        {
          id: 'chat-participants',
          title: 'Chat Participants and Scoping',
          content:
            'Beyond @workspace, Copilot Chat supports additional chat participants that scope the conversation to specific domains. The @vscode participant answers questions about VS Code itself — its settings, keybindings, extensions, and features. The @terminal participant focuses on terminal commands and shell operations.\n\nUsing the right participant helps Copilot provide more targeted answers. Asking "@vscode How do I change the font size?" gives a precise VS Code settings answer. Asking "@terminal How do I find all .ts files modified in the last week?" gives a shell command. Without these participants, Copilot might give a more generic programming answer.\n\nYou can also scope questions by selecting code before asking. When you select a block of code and then ask a question in Chat, Copilot treats the selected code as primary context. This combination of participants, file references, and selections gives you fine-grained control over what Copilot sees when answering your questions.',
          code: {
            language: 'bash',
            snippet:
              '# Chat participants scope your questions:\n\n# @workspace — searches your entire project\n# "@workspace Where is the database schema defined?"\n\n# @vscode — answers about VS Code features\n# "@vscode How do I create a custom snippet?"\n\n# @terminal — helps with shell commands\n# "@terminal How do I find and kill a process using port 3000?"\n\n# #file — attaches specific file context\n# "#file:package.json What scripts are available?"',
          },
        },
      ],
    },
    {
      id: 'custom-instructions',
      title: 'Custom Instructions',
      description:
        'Configure project-level and organization-level custom instructions to tailor Copilot responses to your coding standards.',
      duration: '8 min',
      steps: [
        {
          id: 'copilot-instructions-file',
          title: 'Creating .github/copilot-instructions.md',
          content:
            'Custom instructions let you tell Copilot about your project conventions, preferred patterns, and coding standards. By creating a file at .github/copilot-instructions.md in your repository, you provide persistent context that Copilot includes in every interaction.\n\nThe instructions file is written in plain markdown and should describe your project-specific preferences. For example, you might specify that all functions should use async/await instead of callbacks, that error messages should follow a specific format, or that React components should use functional components with hooks rather than class components.\n\nCopilot reads this file automatically when it is present in your repository. Every chat response and inline suggestion will be influenced by these instructions. This is a powerful way to ensure consistency across a team, as all developers working on the repository will get suggestions that follow the same conventions.',
          code: {
            language: 'markdown',
            snippet:
              '# .github/copilot-instructions.md\n\n## Language & Framework\n- This is a TypeScript project using React 18 and Vite\n- Use functional components with hooks (no class components)\n- Use Vitest for testing, not Jest\n\n## Code Style\n- Use async/await instead of .then() chains\n- Prefer named exports over default exports\n- Use descriptive variable names (no single-letter variables)\n- All functions must have JSDoc comments\n\n## Error Handling\n- Always use custom error classes from src/errors/\n- Log errors with the structured logger from src/utils/logger\n- Never swallow errors silently\n\n## Testing\n- Every new function needs at least 3 test cases\n- Use describe/it blocks, not test()\n- Mock external dependencies with vi.mock()',
          },
          exercise: {
            prompt:
              'Create a .github/copilot-instructions.md file for your project that includes at least 5 coding conventions your team follows. Then test it by asking Copilot Chat to generate a function and checking if it follows your instructions.',
            hint: 'Include conventions about error handling, naming, testing framework, and preferred patterns.',
          },
        },
        {
          id: 'org-level-customization',
          title: 'Organization-Level Customization',
          content:
            'For teams using Copilot Business or Enterprise, administrators can define organization-wide custom instructions that apply to all repositories in the organization. This ensures consistent Copilot behavior across all projects without requiring each repository to maintain its own instructions file.\n\nOrganization instructions are configured in the GitHub organization settings under the Copilot section. These instructions are combined with repository-level instructions when both exist, with repository instructions taking precedence for any conflicting guidance.\n\nThis is particularly useful for enforcing security practices, compliance requirements, and architectural standards. For example, an organization instruction might specify "Never generate code that stores passwords in plain text" or "Always use parameterized queries for database access" to prevent common security vulnerabilities across all repositories.',
          code: {
            language: 'markdown',
            snippet:
              '# Organization-level Copilot Instructions (set in GitHub settings)\n\n## Security Requirements\n- Never hardcode secrets, API keys, or passwords\n- Always use parameterized queries for database operations\n- Validate and sanitize all user input\n- Use HTTPS for all external API calls\n\n## Compliance\n- Include copyright headers in all new files\n- Do not generate code that processes PII without encryption\n- Log all authentication events\n\n## Architecture\n- Follow the hexagonal architecture pattern\n- All external integrations must go through adapter interfaces\n- Use dependency injection for service classes',
          },
        },
        {
          id: 'instruction-best-practices',
          title: 'Best Practices for Custom Instructions',
          content:
            'Writing effective custom instructions is a skill in itself. The best instructions are specific, actionable, and include examples. Vague instructions like "Write clean code" do not help Copilot much, but "Use early returns to reduce nesting — prefer returning early for error cases rather than wrapping the happy path in nested if blocks" gives a clear, implementable guideline.\n\nKeep your instructions focused and concise. A very long instructions file with dozens of rules may exceed the context window, causing some instructions to be dropped. Prioritize the most important conventions and the ones that Copilot is most likely to get wrong without guidance.\n\nUpdate your instructions as your project evolves. If you adopt a new testing framework, switch from REST to GraphQL, or change your state management approach, update the instructions file to reflect the current standards. Treat it as a living document that represents your current best practices.',
          code: {
            language: 'markdown',
            snippet:
              '# Effective vs Ineffective Instructions\n\n# Bad (vague):\n# - Write good code\n# - Handle errors properly\n# - Use best practices\n\n# Good (specific and actionable):\n# - Use Result<T, E> pattern for error handling instead of throwing\n# - Prefer Array.map/filter/reduce over for loops\n# - Name boolean variables with is/has/should prefix\n# - Use zod schemas for runtime validation of API responses\n# - Return early for guard clauses:\n#   function process(input: string | null) {\n#     if (!input) return null;  // early return\n#     // ... main logic\n#   }',
          },
        },
      ],
    },
    {
      id: 'practical-exercises',
      title: 'Practical Chat Exercises',
      description:
        'Put your Copilot Chat skills to work with real-world scenarios: debugging, test generation, and API documentation.',
      duration: '9 min',
      steps: [
        {
          id: 'debug-a-bug',
          title: 'Exercise: Debugging a Bug with Chat',
          content:
            'In this exercise, you will use Copilot Chat to diagnose and fix a real bug. Imagine you have a function that should flatten a nested array, but it produces incorrect results for deeply nested inputs. Instead of manually tracing through the recursion, you will paste the function and the failing test case into Chat and ask for help.\n\nThe workflow for debugging with Chat is straightforward. First, identify the buggy code and any error messages or unexpected output. Then open Chat and describe the problem: "This function should flatten nested arrays but fails for inputs nested more than two levels deep. Here is the failing test case." Include both the code and the test so Copilot has full context.\n\nCopilot will analyze the code, identify the logical error, and suggest a fix with an explanation. This approach is much faster than traditional debugging for logic errors, especially in recursive or complex algorithmic code. You can then follow up with "Now write additional test cases to prevent this regression" to harden the code.',
          code: {
            language: 'typescript',
            snippet:
              '// Buggy function — paste this into Chat with the /fix command\nfunction flattenArray(arr: unknown[]): unknown[] {\n  const result: unknown[] = [];\n  for (const item of arr) {\n    if (Array.isArray(item)) {\n      result.push(...item);  // Bug: only flattens one level!\n    } else {\n      result.push(item);\n    }\n  }\n  return result;\n}\n\n// Failing test:\n// flattenArray([1, [2, [3, [4]]]]) should return [1, 2, 3, 4]\n// but returns [1, 2, [3, [4]]]\n\n// Fixed version (Copilot will suggest this):\nfunction flattenArrayFixed(arr: unknown[]): unknown[] {\n  const result: unknown[] = [];\n  for (const item of arr) {\n    if (Array.isArray(item)) {\n      result.push(...flattenArrayFixed(item));  // Recursive fix\n    } else {\n      result.push(item);\n    }\n  }\n  return result;\n}',
          },
          exercise: {
            prompt:
              'Copy the buggy flattenArray function into a file, then use Copilot Chat with /fix to identify and correct the bug. Verify the fix works with the test case [1, [2, [3, [4]]]].',
            hint: 'The bug is that the function only spreads one level of nesting. The fix requires recursion.',
          },
        },
        {
          id: 'generate-test-suite',
          title: 'Exercise: Generating a Test Suite',
          content:
            'Writing comprehensive tests is one of the best use cases for Copilot Chat. In this exercise, you will take an existing utility module and use /tests to generate a complete test suite. The goal is not just to generate tests but to critically review them and ensure they cover important edge cases.\n\nStart by selecting the functions you want to test. Open Chat and use /tests to generate the initial test suite. Review the generated tests carefully — Copilot often generates good happy-path tests but may miss certain edge cases specific to your business logic. Add any missing cases by asking follow-up questions like "Add tests for when the input is an empty object" or "Test the error case when the API returns a 500."\n\nA good test suite generated by Copilot should cover normal inputs, boundary values, error conditions, and type edge cases. For TypeScript functions, make sure the tests verify type-level behavior as well, such as ensuring the function correctly narrows types or handles union types.',
          code: {
            language: 'typescript',
            snippet:
              '// Utility module to generate tests for\nexport function slugify(text: string): string {\n  return text\n    .toLowerCase()\n    .trim()\n    .replace(/[^\\w\\s-]/g, "")\n    .replace(/[\\s_]+/g, "-")\n    .replace(/-+/g, "-")\n    .replace(/^-|-$/g, "");\n}\n\n// Select it and type /tests — Copilot generates:\ndescribe("slugify", () => {\n  it("converts basic text to slug", () => {\n    expect(slugify("Hello World")).toBe("hello-world");\n  });\n  it("handles special characters", () => {\n    expect(slugify("Hello & World!")).toBe("hello-world");\n  });\n  it("trims whitespace", () => {\n    expect(slugify("  Hello World  ")).toBe("hello-world");\n  });\n  it("handles multiple spaces", () => {\n    expect(slugify("Hello   World")).toBe("hello-world");\n  });\n  it("returns empty string for empty input", () => {\n    expect(slugify("")).toBe("");\n  });\n});',
          },
        },
        {
          id: 'document-api',
          title: 'Exercise: Documenting an API',
          content:
            'In this exercise, you will use Copilot Chat to generate documentation for a REST API module. Good API documentation describes each endpoint, its parameters, request/response formats, and error codes. Copilot can generate all of this from your route handlers and middleware.\n\nSelect your API route file and ask Chat: "Generate API documentation for these endpoints. Include the HTTP method, path, request body schema, response format, possible error codes, and example requests using curl." Copilot will analyze the route handlers and produce structured documentation.\n\nYou can refine the documentation iteratively. Ask for specific formats like "Convert this to OpenAPI 3.0 spec" or "Generate a markdown table of all endpoints." Copilot can also generate client-side TypeScript types from your API documentation, creating a bridge between your backend routes and frontend API calls.',
          code: {
            language: 'typescript',
            snippet:
              '// API routes to document — select and ask Chat to generate docs\nimport { Router, Request, Response } from "express";\n\nconst router = Router();\n\nrouter.get("/api/users", async (req: Request, res: Response) => {\n  const { page = 1, limit = 20 } = req.query;\n  const users = await UserService.list({ page: Number(page), limit: Number(limit) });\n  res.json({ data: users.items, total: users.total });\n});\n\nrouter.post("/api/users", async (req: Request, res: Response) => {\n  const { name, email, role } = req.body;\n  const user = await UserService.create({ name, email, role });\n  res.status(201).json({ data: user });\n});\n\nrouter.delete("/api/users/:id", async (req: Request, res: Response) => {\n  await UserService.delete(req.params.id);\n  res.status(204).send();\n});',
          },
          exercise: {
            prompt:
              'Select an API route file (or create the example above) and ask Copilot Chat to generate complete API documentation including curl examples, request/response schemas, and error codes.',
            hint: 'Ask for the documentation in a specific format like markdown or OpenAPI 3.0 for the most structured output.',
          },
        },
      ],
    },
  ],
};
