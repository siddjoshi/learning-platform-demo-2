import { Course } from '../../types/course';

export const gettingStartedCourse: Course = {
  id: 'getting-started',
  title: 'Getting Started with GitHub Copilot',
  description:
    'Learn how to install, configure, and use GitHub Copilot for the first time. This beginner-friendly course walks you through setup in VS Code and JetBrains, your first code completions, and tips for getting the best suggestions.',
  icon: '🚀',
  difficulty: 'Beginner',
  duration: '30 min',
  tags: ['setup', 'basics', 'vscode'],
  lessons: [
    {
      id: 'installing-copilot',
      title: 'Installing GitHub Copilot',
      description:
        'Set up GitHub Copilot in your editor of choice and sign in with your GitHub account.',
      duration: '5 min',
      steps: [
        {
          id: 'install-vscode-extension',
          title: 'Installing the VS Code Extension',
          content:
            'GitHub Copilot is available as a first-party extension in Visual Studio Code. To install it, open VS Code and navigate to the Extensions panel by clicking the square icon on the left sidebar or pressing Ctrl+Shift+X (Cmd+Shift+X on macOS). In the search bar, type "GitHub Copilot" and look for the official extension published by GitHub. Click Install to add it to your editor.\n\nOnce installed, you will see a Copilot icon appear in the bottom-right status bar of VS Code. The extension includes both the inline suggestion engine and the chat panel. If you are on a GitHub Free plan, you will have access to a limited number of completions per month. Paid plans such as Copilot Individual, Business, or Enterprise provide unlimited completions and additional features like custom instructions and organization-level policy controls.\n\nAfter installation, VS Code may prompt you to reload the window. Go ahead and reload to ensure the extension initializes properly. You should now see the Copilot icon in the status bar indicating that the extension is loaded and ready for sign-in.',
          code: {
            language: 'bash',
            snippet:
              '# You can also install the extension from the command line\ncode --install-extension GitHub.copilot\ncode --install-extension GitHub.copilot-chat',
          },
        },
        {
          id: 'install-jetbrains',
          title: 'Installing in JetBrains IDEs',
          content:
            'GitHub Copilot also supports JetBrains IDEs including IntelliJ IDEA, PyCharm, WebStorm, GoLand, and others. To install, open your JetBrains IDE and go to Settings (Ctrl+Alt+S on Windows/Linux, Cmd+, on macOS). Navigate to Plugins, then click Marketplace. Search for "GitHub Copilot" and click Install.\n\nAfter the plugin installs, restart your IDE when prompted. You will see a GitHub Copilot entry in the Tools menu and a status indicator in the bottom bar. The JetBrains plugin provides inline completions similar to VS Code, though the chat experience may differ slightly in its UI placement. The core suggestion engine is the same across all supported editors.\n\nNote that the JetBrains plugin requires JetBrains IDE version 2023.1 or later for the best experience. Older versions may work but could lack newer features such as the chat panel or agent mode integration.',
        },
        {
          id: 'sign-in-github',
          title: 'Signing In with Your GitHub Account',
          content:
            'After installing the extension, you need to authenticate with your GitHub account. In VS Code, click the Copilot icon in the status bar or open the Command Palette (Ctrl+Shift+P) and type "GitHub Copilot: Sign In." This will open a browser window where you authorize the Copilot extension to access your GitHub account.\n\nOnce you approve the authorization in the browser, VS Code will receive a token and store it securely. You should see the Copilot icon change to indicate an active connection. If you belong to an organization with a Copilot Business or Enterprise license, the extension will automatically detect your seat assignment.\n\nIf sign-in fails, check that you are not behind a corporate proxy that blocks OAuth flows. You can also manually set the authentication token in VS Code settings under "GitHub Copilot: Authentication." For JetBrains, the sign-in process is nearly identical and can be triggered from the Tools > GitHub Copilot menu.',
          exercise: {
            prompt:
              'Install the GitHub Copilot extension in your editor, sign in with your GitHub account, and verify that the Copilot status bar icon shows an active connection.',
            hint: 'Look for the Copilot icon in the bottom status bar. It should show a checkmark or active indicator after successful sign-in.',
          },
        },
      ],
    },
    {
      id: 'first-completion',
      title: 'Your First Code Completion',
      description:
        'See GitHub Copilot in action by triggering your first inline suggestion and learning how to accept it.',
      duration: '7 min',
      steps: [
        {
          id: 'trigger-suggestion',
          title: 'Triggering an Inline Suggestion',
          content:
            'GitHub Copilot generates code suggestions as you type, displaying them as grayed-out "ghost text" inline with your code. To see this in action, create a new TypeScript file and start typing a function signature. For example, type "function calculateTotal(" and pause for a moment. Copilot will analyze the function name, any surrounding code, and open files to generate a completion.\n\nThe suggestion appears directly in your editor as dimmed text after your cursor. This ghost text is not yet part of your file — it is a preview of what Copilot proposes. You can continue typing to refine the suggestion, or you can accept it. If the suggestion does not appear immediately, wait a second or two. Copilot sends your context to the model and streams the result back, which may take a moment on the first request.\n\nYou can also trigger suggestions manually by pressing Ctrl+Space or by using the Command Palette and selecting "GitHub Copilot: Trigger Inline Suggestion." This is useful if automatic suggestions are disabled or if you want to force a refresh.',
          code: {
            language: 'typescript',
            snippet:
              '// Type this function signature and pause — Copilot will suggest the body\nfunction calculateTotal(items: { price: number; quantity: number }[]): number {\n  // Copilot will likely suggest:\n  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);\n}',
          },
        },
        {
          id: 'accept-with-tab',
          title: 'Accepting Suggestions with Tab',
          content:
            'Once a ghost text suggestion appears, press the Tab key to accept it. The grayed-out text will become part of your actual code, just as if you had typed it yourself. This is the primary way to interact with Copilot inline suggestions and it quickly becomes second nature.\n\nIf you want to accept only part of a suggestion, you can use Ctrl+Right Arrow (Cmd+Right Arrow on macOS) to accept the next word of the suggestion instead of the entire thing. This is helpful when the first part of the suggestion is correct but you want to modify the rest.\n\nTo dismiss a suggestion entirely, press Escape or simply continue typing something different. Copilot will generate a new suggestion based on what you type next. You can also cycle through alternative suggestions using Alt+] to see the next suggestion and Alt+[ to see the previous one. This lets you browse multiple possible completions before choosing one.',
          code: {
            language: 'typescript',
            snippet:
              '// After accepting the suggestion with Tab, your code looks like this:\nfunction calculateTotal(items: { price: number; quantity: number }[]): number {\n  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);\n}\n\n// Keyboard shortcuts:\n// Tab           → Accept full suggestion\n// Ctrl+→        → Accept next word\n// Alt+]         → Next alternative suggestion\n// Alt+[         → Previous alternative suggestion\n// Escape        → Dismiss suggestion',
          },
          exercise: {
            prompt:
              'Create a new file called "utils.ts" and write a function signature for "function reverseString(str: string): string". Let Copilot suggest the implementation and accept it with Tab.',
            hint: 'Try writing a comment above the function like "// Reverses a string character by character" to give Copilot more context.',
          },
        },
        {
          id: 'multi-line-completions',
          title: 'Multi-Line Completions',
          content:
            'Copilot does not just complete single lines — it can generate entire function bodies, classes, and even multi-function blocks. When you define a function signature and press Enter, Copilot may suggest multiple lines of implementation at once. The ghost text will show the complete body with proper indentation.\n\nMulti-line completions are especially powerful when you provide clear context through function names, parameter types, and comments. For instance, writing a comment like "// Sort an array of users by last name, then first name" followed by a function signature gives Copilot enough context to generate a complete, correct sort function.\n\nTo get the best multi-line completions, keep your file focused on related functionality. Copilot considers the surrounding code and open tabs as context, so having relevant type definitions and related functions nearby helps it generate more accurate suggestions.',
          code: {
            language: 'typescript',
            snippet:
              '// Copilot can generate entire function bodies\ninterface User {\n  firstName: string;\n  lastName: string;\n  email: string;\n}\n\n// Sort users by last name, then by first name\nfunction sortUsers(users: User[]): User[] {\n  return users.sort((a, b) => {\n    const lastNameCompare = a.lastName.localeCompare(b.lastName);\n    if (lastNameCompare !== 0) return lastNameCompare;\n    return a.firstName.localeCompare(b.firstName);\n  });\n}',
          },
        },
      ],
    },
    {
      id: 'understanding-suggestions',
      title: 'Understanding Suggestions',
      description:
        'Learn how Copilot reads context from your code, open files, and comments to generate relevant suggestions.',
      duration: '7 min',
      steps: [
        {
          id: 'context-from-code',
          title: 'How Copilot Reads Your Code Context',
          content:
            'GitHub Copilot does not just look at the current line you are typing. It uses a sophisticated context-gathering system that considers multiple sources of information. The primary context is the code in your current file — everything above and below your cursor. Copilot prioritizes nearby code, so functions and types defined close to your cursor have the strongest influence on suggestions.\n\nBeyond the current file, Copilot also considers other open tabs in your editor. If you have a type definition file open alongside your implementation file, Copilot can use those types to provide more accurate completions. This is why keeping relevant files open while coding leads to better suggestions.\n\nThe context window has a limited size, so Copilot cannot read your entire codebase at once. It selects the most relevant snippets from your current file and open tabs to fill this window. Understanding this helps you strategically organize your workspace — keep the most relevant files open and close unrelated ones to give Copilot the best possible context.',
        },
        {
          id: 'comments-as-prompts',
          title: 'Using Comments as Prompts',
          content:
            'One of the most effective techniques for getting great Copilot suggestions is writing descriptive comments before your code. Comments act as natural-language prompts that tell Copilot exactly what you want. Instead of hoping Copilot guesses your intent from a function name alone, you can be explicit.\n\nFor example, writing "// Validate email format using a regex that checks for a local part, @ symbol, and domain with at least one dot" before a function gives Copilot a precise specification to implement. The more specific your comment, the more targeted the suggestion will be.\n\nThis technique is sometimes called "comment-driven development" and is especially useful when you are writing complex algorithms or business logic that has specific requirements. Think of each comment as a mini-specification that guides the AI toward your desired implementation. You can also use JSDoc-style comments with parameter descriptions and return type explanations for even more context.',
          code: {
            language: 'typescript',
            snippet:
              '// Validate an email address using a regex pattern\n// Must check for: local part, @ symbol, domain, and TLD\n// Returns true if valid, false otherwise\nfunction isValidEmail(email: string): boolean {\n  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;\n  return emailRegex.test(email);\n}\n\n/**\n * Calculate compound interest\n * @param principal - Initial investment amount\n * @param rate - Annual interest rate as a decimal (e.g., 0.05 for 5%)\n * @param times - Number of times interest is compounded per year\n * @param years - Number of years\n * @returns The final amount after compound interest\n */\nfunction compoundInterest(principal: number, rate: number, times: number, years: number): number {\n  return principal * Math.pow(1 + rate / times, times * years);\n}',
          },
          exercise: {
            prompt:
              'Write a detailed comment describing a function that converts a temperature from Celsius to Fahrenheit, then let Copilot generate the function implementation from your comment.',
            hint: 'Include the formula in your comment: F = C * 9/5 + 32. More detail leads to more accurate suggestions.',
          },
        },
        {
          id: 'open-files-matter',
          title: 'Why Open Files Matter',
          content:
            'Copilot builds its context from the files you currently have open in your editor. This means that strategically opening relevant files can dramatically improve suggestion quality. If you are writing a service that uses a data model, having the model definition file open in another tab provides Copilot with the type information it needs.\n\nFor example, if you open an interface file defining a User type with fields like id, name, email, and role, and then switch to a new file to write a user service, Copilot will be able to reference those exact field names and types in its suggestions. Without the interface file open, Copilot has to guess at field names and may produce less accurate code.\n\nThis principle extends to test files as well. If you open an existing test file alongside the module you are testing, Copilot can learn your testing patterns — which assertion library you use, how you structure describe blocks, and what mocking patterns you prefer. It then applies these patterns when suggesting new test code.',
          code: {
            language: 'typescript',
            snippet:
              '// File 1 (open tab): models/user.ts\nexport interface User {\n  id: string;\n  name: string;\n  email: string;\n  role: "admin" | "user" | "guest";\n}\n\n// File 2 (active tab): services/userService.ts\n// With the User interface open in another tab,\n// Copilot knows the exact shape of User\nimport { User } from "../models/user";\n\nfunction filterAdmins(users: User[]): User[] {\n  return users.filter((user) => user.role === "admin");\n}',
          },
        },
      ],
    },
    {
      id: 'copilot-settings',
      title: 'Copilot Settings & Configuration',
      description:
        'Customize how GitHub Copilot behaves, including toggling suggestions, adjusting delays, and configuring language preferences.',
      duration: '5 min',
      steps: [
        {
          id: 'enable-disable',
          title: 'Enabling and Disabling Copilot',
          content:
            'You can enable or disable GitHub Copilot globally or per language. To toggle it quickly, click the Copilot icon in the VS Code status bar. A menu appears with options to disable Copilot globally or for the current language. This is useful when you want to write code manually without suggestions, such as during a learning exercise or code review.\n\nYou can also configure this in VS Code settings (Ctrl+,) by searching for "Copilot enable." The setting github.copilot.enable accepts a dictionary where keys are language identifiers and values are booleans. Set a language to false to disable suggestions for that language while keeping them active for others.\n\nFor organizational deployments, administrators can control Copilot availability at the organization or enterprise level through GitHub settings. This includes the ability to allow or block Copilot for specific repositories, which is useful for codebases containing sensitive intellectual property.',
          code: {
            language: 'json',
            snippet:
              '// VS Code settings.json\n{\n  "github.copilot.enable": {\n    "*": true,\n    "markdown": false,\n    "plaintext": false,\n    "yaml": true\n  }\n}',
          },
        },
        {
          id: 'suggestion-preferences',
          title: 'Suggestion Delay and Display Preferences',
          content:
            'Copilot offers several settings to fine-tune when and how suggestions appear. The inline suggestion delay controls how long Copilot waits after you stop typing before showing a suggestion. A shorter delay means faster suggestions but may feel intrusive if you are thinking about what to type. A longer delay gives you more breathing room.\n\nYou can also configure whether suggestions appear automatically or only when manually triggered. Setting "editor.inlineSuggest.enabled" to false disables automatic inline suggestions, but you can still trigger them manually with Ctrl+Space. This gives you full control over when Copilot activates.\n\nAdditionally, the "github.copilot.advanced" settings allow you to configure the number of suggestion alternatives that Copilot generates behind the scenes. More alternatives mean a higher chance of a good suggestion but may use more resources. The default balance works well for most developers.',
          code: {
            language: 'json',
            snippet:
              '// VS Code settings.json — suggestion preferences\n{\n  "editor.inlineSuggest.enabled": true,\n  "editor.inlineSuggest.showToolbar": "onHover",\n  "github.copilot.advanced": {\n    "inlineSuggestCount": 3,\n    "length": 500\n  }\n}',
          },
          exercise: {
            prompt:
              'Open your VS Code settings.json and disable Copilot for markdown files while keeping it enabled for all other languages. Then verify by opening a .md file — you should see no ghost text suggestions.',
            hint: 'Use the "github.copilot.enable" setting with "*": true and "markdown": false.',
          },
        },
        {
          id: 'language-specific-config',
          title: 'Language-Specific Configuration',
          content:
            'Different programming languages benefit from different Copilot configurations. For example, you might want aggressive suggestions in TypeScript where type information helps Copilot be accurate, but prefer manual triggering in Python where suggestions might be less precise without type hints.\n\nVS Code allows you to set language-specific editor settings using the "[language]" syntax in settings.json. You can combine this with Copilot settings to create a tailored experience. For example, you might enable auto-completion in TypeScript and JavaScript but set it to manual-only for shell scripts.\n\nRemember that Copilot supports a wide range of languages including TypeScript, JavaScript, Python, Java, C#, Go, Rust, Ruby, PHP, and many others. The quality of suggestions varies by language, with the best results typically seen in popular languages that have abundant training data.',
          code: {
            language: 'json',
            snippet:
              '// Language-specific settings in VS Code\n{\n  "[typescript]": {\n    "editor.inlineSuggest.enabled": true\n  },\n  "[python]": {\n    "editor.inlineSuggest.enabled": true\n  },\n  "[shellscript]": {\n    "editor.inlineSuggest.enabled": false\n  }\n}',
          },
        },
      ],
    },
    {
      id: 'tips-better-suggestions',
      title: 'Tips for Better Suggestions',
      description:
        'Maximize the quality of Copilot suggestions with naming conventions, context files, and strategic coding patterns.',
      duration: '6 min',
      steps: [
        {
          id: 'descriptive-names',
          title: 'Use Descriptive Names',
          content:
            'The single most impactful thing you can do to improve Copilot suggestions is to use clear, descriptive names for functions, variables, and parameters. A function named "processData" gives Copilot almost no information about what the function should do. In contrast, "calculateMonthlyRevenueByRegion" tells Copilot exactly what kind of calculation, what time period, and what grouping to use.\n\nThis principle applies to variables and parameters too. Instead of "const d = getData()", write "const activeUserProfiles = fetchActiveUserProfiles()". The descriptive name helps Copilot understand not only the current line but also how the variable will be used later in the function.\n\nType annotations serve a similar purpose. In TypeScript, adding return types and parameter types gives Copilot strong signals about the expected behavior. Even in dynamically typed languages like Python, adding type hints dramatically improves suggestion quality because the model can reason about data shapes and method availability.',
          code: {
            language: 'typescript',
            snippet:
              '// Bad: Copilot has little context to work with\nfunction process(d: any[]): any {\n  // Copilot guesses randomly\n}\n\n// Good: Copilot knows exactly what to generate\nfunction filterActiveSubscriptionsByPlan(\n  subscriptions: Subscription[],\n  planType: "free" | "pro" | "enterprise"\n): Subscription[] {\n  return subscriptions.filter(\n    (sub) => sub.status === "active" && sub.plan === planType\n  );\n}',
          },
        },
        {
          id: 'provide-examples',
          title: 'Provide Examples and Context',
          content:
            'When working with data transformations or parsing logic, providing an example of the expected input and output in a comment is extremely effective. Copilot can use these examples as specifications to generate the correct transformation logic.\n\nFor instance, if you need a function that converts a date string from "MM/DD/YYYY" to "YYYY-MM-DD", writing a comment with a concrete example like "// Input: 12/25/2024 -> Output: 2024-12-25" gives Copilot a clear target. This is much more effective than describing the transformation in abstract terms.\n\nYou can also provide context by writing a few related functions first. If Copilot sees a pattern in your existing code — such as a set of validation functions that all follow the same structure — it will continue that pattern for new functions. This is why coding in a consistent style pays dividends when working with AI assistance.',
          code: {
            language: 'typescript',
            snippet:
              '// Example: Convert date from MM/DD/YYYY to YYYY-MM-DD\n// Input:  "12/25/2024" -> Output: "2024-12-25"\n// Input:  "01/15/2023" -> Output: "2023-01-15"\nfunction convertDateFormat(dateStr: string): string {\n  const [month, day, year] = dateStr.split("/");\n  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;\n}',
          },
          exercise: {
            prompt:
              'Write a comment with three example input-output pairs for a function that converts a camelCase string to snake_case, then let Copilot generate the implementation.',
            hint: 'Example: "firstName" -> "first_name", "getUserById" -> "get_user_by_id".',
          },
        },
        {
          id: 'context-files-strategy',
          title: 'Strategic Use of Context Files',
          content:
            'To get the best Copilot experience on a project, think about which files provide the most useful context. Type definition files, configuration schemas, and API response interfaces are excellent context sources. Before starting a coding session, open the key type files and existing implementations that relate to what you are building.\n\nSome teams create dedicated "context files" that describe project conventions. For example, a CONVENTIONS.md file that describes the project coding style, error handling patterns, and naming conventions can be referenced by Copilot when it is open in a tab. While Copilot does not read markdown as strongly as code, having these conventions near the top of your workspace helps.\n\nAnother strategy is to keep a "scratchpad" file open where you paste relevant code snippets or type definitions from other parts of the codebase. This manually curated context can be more effective than relying on Copilot to find relevant code on its own, especially in large monorepos where the most relevant code might be far from your current file.',
          code: {
            language: 'typescript',
            snippet:
              '// Tip: Open these files in tabs before coding\n// 1. Your type definitions (types/api.ts)\n// 2. Existing similar implementations (services/existingService.ts)\n// 3. Test files with your preferred patterns (tests/example.test.ts)\n\n// This gives Copilot maximum context to work with\n// and helps it follow your project conventions.',
          },
        },
      ],
    },
  ],
};
