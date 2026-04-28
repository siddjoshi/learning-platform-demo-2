import { Course } from '../../types/course';

export const mcpServersCourse: Course = {
  id: 'mcp-servers',
  title: 'MCP Servers & Tool Integration',
  description:
    'Master the Model Context Protocol (MCP) to extend GitHub Copilot with custom tools, knowledge bases, and external integrations. Learn to build local and remote MCP servers, connect private documentation via RAG pipelines, and configure MCP across VS Code and the CLI for a supercharged AI-assisted workflow.',
  icon: '🔌',
  difficulty: 'Advanced',
  duration: '50 min',
  tags: ['mcp', 'model-context-protocol', 'tools', 'knowledge-bases'],

  lessons: [
    // ── Lesson 1 ─────────────────────────────────────────────────────────
    {
      id: 'what-is-mcp',
      title: 'What is MCP?',
      description:
        'Understand the Model Context Protocol, why it was created, and how its client-server architecture enables tool integration with large language models.',
      duration: '8 min',
      steps: [
        {
          id: 'mcp-intro',
          title: 'Introduction to MCP and Why It Exists',
          content: `The Model Context Protocol (MCP) is an open standard originally developed by Anthropic that defines how large language models communicate with external tools, data sources, and services. Before MCP, every AI tool integration required a bespoke adapter — each IDE plugin, each CLI tool, and each cloud service spoke its own proprietary language. MCP replaces that fragmented landscape with a single, well-defined protocol.

Think of MCP the way you think of USB for peripherals: before USB, every device had a unique connector and driver model. MCP gives AI assistants a universal "port" for tools. When GitHub Copilot supports MCP, any server that implements the protocol can instantly provide new capabilities — file search, database queries, API calls, or entirely custom operations — without requiring changes to Copilot itself.

The protocol is transport-agnostic, meaning it can run over standard I/O (stdin/stdout) for local tools or over HTTP with Server-Sent Events (SSE) for remote services. This flexibility lets you start with a simple local script and later promote it to a hosted microservice without rewriting the integration logic.`,
          code: {
            language: 'json',
            snippet: `// High-level view of an MCP interaction
{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "search_codebase",
    "arguments": {
      "query": "authentication middleware",
      "maxResults": 10
    }
  },
  "id": 1
}`,
          },
        },
        {
          id: 'mcp-architecture',
          title: 'The MCP Architecture: Client, Server & Transport',
          content: `MCP follows a client-server model built on top of JSON-RPC 2.0. The **host** is the application the user interacts with — for example, VS Code with GitHub Copilot or the Copilot CLI. Inside the host lives an **MCP client** that maintains a one-to-one connection with each **MCP server**. Each server exposes a set of capabilities: tools the model can invoke, resources it can read, and prompts it can use.

The transport layer sits between client and server and is responsible for carrying JSON-RPC messages back and forth. Two transports are defined by the specification. The **stdio** transport launches the server as a child process and communicates over stdin/stdout — ideal for local tools that need no network. The **HTTP + SSE** transport uses regular HTTP POST requests from client to server and a Server-Sent Events stream from server to client — ideal for remote or shared servers.

A single host can connect to many MCP servers simultaneously. For instance, Copilot might talk to a file-system server for local code search, a Postgres server for database queries, and a cloud-hosted documentation server — all at the same time, each through its own client instance.`,
          code: {
            language: 'text',
            snippet: `┌─────────────────────────────────────────────┐
│  Host (VS Code / Copilot CLI)               │
│                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ MCP      │  │ MCP      │  │ MCP      │   │
│  │ Client A │  │ Client B │  │ Client C │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │              │              │         │
└───────┼──────────────┼──────────────┼─────────┘
        │ stdio        │ stdio        │ HTTP+SSE
  ┌─────▼─────┐  ┌─────▼─────┐  ┌────▼──────┐
  │ Local FS  │  │ Database  │  │ Remote    │
  │ Server    │  │ Server    │  │ Docs API  │
  └───────────┘  └───────────┘  └───────────┘`,
          },
          exercise: {
            prompt:
              'In your own words, explain how MCP differs from calling a REST API directly from a prompt. What advantages does the protocol layer provide?',
            hint: 'Think about discovery, schema validation, and the fact that the model can decide which tool to call at runtime.',
          },
        },
        {
          id: 'protocol-messages',
          title: 'Protocol Messages and Capabilities',
          content: `Every MCP session begins with an **initialize** handshake. The client sends its supported protocol version and capabilities; the server responds with its own. This negotiation ensures both sides agree on which features are available before any real work happens. After initialization the client sends an \`initialized\` notification, and the session is ready.

Servers advertise three main capability categories. **Tools** are model-invocable functions — the server describes each tool's name, description, and JSON Schema for its parameters. **Resources** are data the client can read, similar to GET endpoints — for example, a file listing or a database schema. **Prompts** are reusable prompt templates the server offers to the model.

During a conversation, the LLM decides which tools to call based on their descriptions and the user's request. The host routes the \`tools/call\` request to the correct MCP client, which forwards it to the server, receives the result, and passes it back to the model for further reasoning. This loop can repeat multiple times within a single user turn, allowing the model to chain tool calls together.`,
          code: {
            language: 'json',
            snippet: `// Initialize handshake — client request
{
  "jsonrpc": "2.0",
  "method": "initialize",
  "params": {
    "protocolVersion": "2025-03-26",
    "clientInfo": { "name": "copilot-cli", "version": "1.0.0" },
    "capabilities": {}
  },
  "id": 0
}

// Initialize handshake — server response
{
  "jsonrpc": "2.0",
  "result": {
    "protocolVersion": "2025-03-26",
    "serverInfo": { "name": "my-mcp-server", "version": "0.1.0" },
    "capabilities": {
      "tools": { "listChanged": true },
      "resources": { "subscribe": false }
    }
  },
  "id": 0
}`,
          },
        },
        {
          id: 'mcp-vs-traditional-apis',
          title: 'Comparing MCP to Traditional API Integrations',
          content: `Without MCP, integrating an external service into an AI workflow typically means writing glue code that is tightly coupled to both the AI platform and the service. If you want Copilot to query a Jira board, you write a Copilot-specific extension that calls the Jira REST API, parses the response, and formats it for the model. If you then want the same capability in Cursor or another AI tool, you rewrite the integration from scratch.

MCP decouples these two concerns. The Jira MCP server only needs to know how to speak MCP and how to call Jira. Any host that implements the MCP client spec can connect to it immediately. This "write once, use everywhere" property is what makes MCP so powerful — it creates a growing ecosystem of reusable tool servers.

Another key difference is **discoverability**. Traditional integrations are hard-coded; the AI only knows about tools the developer explicitly wired in. With MCP, the server declares its tools dynamically during the initialize handshake, and new tools can be added without touching the host. The model reads the tool descriptions at runtime, so it can decide when and how to use them based on the conversation context.`,
          exercise: {
            prompt:
              'List three scenarios in your daily workflow where an MCP server could save you time compared to manually copying data between tools.',
            hint: 'Think about database lookups, documentation searches, or ticket tracking systems you use regularly.',
          },
        },
      ],
    },

    // ── Lesson 2 ─────────────────────────────────────────────────────────
    {
      id: 'local-mcp-servers',
      title: 'Local MCP Servers',
      description:
        'Build stdio-based MCP servers that run on your machine, providing file system access, database queries, and other local tool integrations.',
      duration: '12 min',
      steps: [
        {
          id: 'stdio-transport',
          title: 'Understanding the stdio Transport',
          content: `The stdio transport is the simplest way to run an MCP server. The host launches your server as a child process, then sends JSON-RPC messages to the process's stdin and reads responses from its stdout. Because everything happens over standard I/O, there is no network involved — the server can access local files, databases, and CLI tools with the same permissions as the user running the host.

To build a stdio server you use the official \`@modelcontextprotocol/sdk\` package. The SDK provides a \`McpServer\` class that handles the JSON-RPC framing, capability negotiation, and message routing for you. You simply register your tools, resources, or prompts, then call \`server.connect(transport)\` with a \`StdioServerTransport\` instance. The SDK takes care of reading from stdin, parsing messages, dispatching handlers, and writing responses to stdout.

One important rule: your server must never write anything other than MCP protocol messages to stdout. If you need to log debug information, write to stderr instead. Any stray output on stdout will corrupt the protocol stream and cause the client to disconnect.`,
          code: {
            language: 'typescript',
            snippet: `import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "hello-mcp",
  version: "0.1.0",
});

// Register a simple tool
server.tool(
  "greet",
  "Return a greeting for the given name",
  { name: z.string().describe("Name to greet") },
  async ({ name }) => ({
    content: [{ type: "text", text: \`Hello, \${name}! 👋\` }],
  })
);

// Start listening on stdio
const transport = new StdioServerTransport();
await server.connect(transport);
// Server is now running — the SDK handles the message loop`,
          },
        },
        {
          id: 'filesystem-server',
          title: 'Building a File System MCP Server',
          content: `A file system MCP server gives the AI assistant the ability to search, read, and sometimes write files on your local machine. This is one of the most practical MCP servers you can build because it lets Copilot reach beyond the currently open editor and explore your entire project tree, read configuration files, or inspect build artifacts.

The server below exposes two tools: \`list_files\` for directory listings and \`read_file\` for reading file contents. Both tools validate their inputs using Zod schemas, which the SDK automatically converts to JSON Schema for the tool descriptions sent to the client. The \`read_file\` tool includes a basic security check to prevent path traversal outside an allowed root directory.

When designing file system tools, always think about security boundaries. Restrict operations to a specific directory subtree, avoid exposing write operations unless absolutely necessary, and never follow symbolic links that escape the allowed root. These safeguards are especially important because the model — not the user — decides which tool calls to make.`,
          code: {
            language: 'typescript',
            snippet: `import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import * as fs from "fs/promises";
import * as path from "path";

const ALLOWED_ROOT = process.env.PROJECT_ROOT ?? process.cwd();

const server = new McpServer({
  name: "filesystem-server",
  version: "0.2.0",
});

server.tool(
  "list_files",
  "List files and directories under a given path",
  {
    dirPath: z
      .string()
      .describe("Relative path from project root"),
  },
  async ({ dirPath }) => {
    const absolute = path.resolve(ALLOWED_ROOT, dirPath);
    if (!absolute.startsWith(ALLOWED_ROOT)) {
      throw new Error("Path traversal not allowed");
    }
    const entries = await fs.readdir(absolute, {
      withFileTypes: true,
    });
    const listing = entries.map(
      (e) => \`\${e.isDirectory() ? "📁" : "📄"} \${e.name}\`
    );
    return {
      content: [{ type: "text", text: listing.join("\\n") }],
    };
  }
);

server.tool(
  "read_file",
  "Read the contents of a file",
  {
    filePath: z
      .string()
      .describe("Relative path from project root"),
  },
  async ({ filePath }) => {
    const absolute = path.resolve(ALLOWED_ROOT, filePath);
    if (!absolute.startsWith(ALLOWED_ROOT)) {
      throw new Error("Path traversal not allowed");
    }
    const text = await fs.readFile(absolute, "utf-8");
    return { content: [{ type: "text", text }] };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);`,
          },
          exercise: {
            prompt:
              'Extend the file system server above with a "search_files" tool that accepts a glob pattern and returns matching file paths. Use the `glob` or `fast-glob` npm package.',
            hint: 'Import fast-glob, resolve the pattern relative to ALLOWED_ROOT, and return the matched paths as a newline-separated text content block.',
          },
        },
        {
          id: 'database-server',
          title: 'Database Query Server',
          content: `A database MCP server lets the AI assistant run read-only SQL queries against a local or networked database. This is incredibly useful for data exploration — you can ask Copilot natural-language questions about your data, and it will translate them into SQL, execute them via the MCP server, and summarize the results.

The example below connects to a SQLite database using the \`better-sqlite3\` package. It exposes two tools: \`list_tables\` for schema discovery and \`query\` for running SELECT statements. The \`query\` tool explicitly rejects any statement that does not start with SELECT (after trimming and uppercasing) to prevent accidental writes. In production you might use a read-only database connection or a restricted database user for additional safety.

Schema discovery is an important design pattern for database MCP servers. By exposing a tool that lists tables and their columns, you help the model understand the data shape before writing queries. Without it, the model would have to guess column names, leading to frequent errors.`,
          code: {
            language: 'typescript',
            snippet: `import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import Database from "better-sqlite3";

const db = new Database(process.env.DB_PATH ?? "app.db", {
  readonly: true,
});

const server = new McpServer({
  name: "sqlite-server",
  version: "0.1.0",
});

server.tool(
  "list_tables",
  "List all tables and their columns in the database",
  {},
  async () => {
    const tables = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table'"
      )
      .all() as { name: string }[];

    const schema = tables.map((t) => {
      const cols = db.prepare(\`PRAGMA table_info(\${t.name})\`).all();
      const colNames = (cols as { name: string }[])
        .map((c) => c.name)
        .join(", ");
      return \`\${t.name}: \${colNames}\`;
    });

    return {
      content: [{ type: "text", text: schema.join("\\n") }],
    };
  }
);

server.tool(
  "query",
  "Run a read-only SQL SELECT query",
  {
    sql: z.string().describe("A SELECT SQL statement"),
  },
  async ({ sql }) => {
    if (!sql.trim().toUpperCase().startsWith("SELECT")) {
      throw new Error("Only SELECT queries are allowed");
    }
    const rows = db.prepare(sql).all();
    return {
      content: [
        { type: "text", text: JSON.stringify(rows, null, 2) },
      ],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);`,
          },
        },
        {
          id: 'error-handling-logging',
          title: 'Error Handling and Logging',
          content: `Robust error handling is critical in MCP servers because errors need to travel back through the JSON-RPC layer so the model can understand what went wrong and retry or adjust its approach. The MCP SDK distinguishes between two kinds of failures: **expected errors** that are part of a tool's normal result (e.g., "file not found") and **unexpected errors** that indicate a bug in the server (e.g., an unhandled exception).

For expected errors, return them as a tool result with \`isError: true\`. This tells the model that the tool executed but produced an error condition it should reason about. For unexpected errors, throw an \`McpError\` with an appropriate JSON-RPC error code. The SDK will serialize the error into a proper JSON-RPC error response and send it to the client.

Logging deserves special attention. As mentioned earlier, stdout is reserved for protocol messages. Use stderr for all diagnostic output. A common pattern is to use a lightweight logger (like \`pino\` or even a simple \`console.error\` wrapper) configured to write to stderr. You can also use the MCP protocol's built-in \`notifications/message\` to send log entries to the client, which may display them in a debug panel.`,
          code: {
            language: 'typescript',
            snippet: `import { McpError, ErrorCode } from "@modelcontextprotocol/sdk/types.js";

// Pattern 1: Expected error — return as tool result
server.tool(
  "read_config",
  "Read a project config file",
  { name: z.string() },
  async ({ name }) => {
    try {
      const data = await fs.readFile(name, "utf-8");
      return { content: [{ type: "text", text: data }] };
    } catch (err: unknown) {
      // File not found is expected — tell the model
      return {
        content: [
          {
            type: "text",
            text: \`File "\${name}" not found. Available configs: package.json, tsconfig.json\`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Pattern 2: Unexpected error — throw McpError
server.tool(
  "heavy_computation",
  "Run an expensive analysis",
  { input: z.string() },
  async ({ input }) => {
    if (input.length > 100_000) {
      throw new McpError(
        ErrorCode.InvalidParams,
        "Input exceeds the 100 KB size limit"
      );
    }
    // ... perform computation ...
    return { content: [{ type: "text", text: "done" }] };
  }
);

// Logging to stderr (safe — does not corrupt protocol)
function log(level: string, msg: string) {
  process.stderr.write(
    \`[\${new Date().toISOString()}] \${level}: \${msg}\\n\`
  );
}
log("info", "MCP server started");`,
          },
          exercise: {
            prompt:
              'Add a health-check tool to your MCP server that returns the server uptime, memory usage, and the number of tool calls handled so far. Track tool call count with a module-level counter.',
            hint: 'Use `process.uptime()` and `process.memoryUsage()` for system metrics, and increment a counter variable inside each tool handler or via middleware.',
          },
        },
      ],
    },

    // ── Lesson 3 ─────────────────────────────────────────────────────────
    {
      id: 'remote-mcp-servers',
      title: 'Remote MCP Servers',
      description:
        'Build and deploy MCP servers that communicate over HTTP and Server-Sent Events, enabling cloud-hosted tool integrations and shared team servers.',
      duration: '10 min',
      steps: [
        {
          id: 'http-sse-transport',
          title: 'HTTP + SSE Transport Explained',
          content: `The HTTP + Server-Sent Events (SSE) transport allows MCP servers to run as standalone network services. This is the right choice when you want a single MCP server shared by multiple developers, when the server needs to run on a remote machine or in the cloud, or when the tool integrations require long-lived network connections that outlast a single IDE session.

The communication pattern works as follows. The client opens an SSE connection to the server's event endpoint (typically \`/sse\`). The server uses this persistent connection to push messages — primarily responses and notifications — to the client. When the client needs to send a request (like \`tools/call\`), it sends an HTTP POST to the server's message endpoint (typically \`/messages\`). The server processes the request and pushes the response back through the SSE stream.

The latest MCP specification (2025-03-26) also introduces **Streamable HTTP**, a simplified transport that uses a single HTTP endpoint for both directions. The client POSTs JSON-RPC requests, and the server can respond with either a direct JSON response or upgrade the response to an SSE stream for streaming results. This newer transport is simpler to deploy behind load balancers and proxies because it does not require a separate long-lived SSE connection.`,
          code: {
            language: 'text',
            snippet: `HTTP + SSE Transport Flow
═════════════════════════

Client                          Server
  │                                │
  │── GET /sse ──────────────────▶│  (open SSE stream)
  │◀─ SSE: endpoint=/messages ────│  (server tells client where to POST)
  │                                │
  │── POST /messages ────────────▶│  { "method": "initialize", ... }
  │◀─ SSE: message ───────────────│  { "result": { capabilities... } }
  │                                │
  │── POST /messages ────────────▶│  { "method": "tools/call", ... }
  │◀─ SSE: message ───────────────│  { "result": { content: [...] } }
  │                                │
  │── POST /messages ────────────▶│  { "method": "shutdown" }
  │◀─ SSE: close ─────────────────│
  │                                │`,
          },
        },
        {
          id: 'build-remote-server',
          title: 'Building a Remote MCP Server',
          content: `Building a remote MCP server is similar to building a local one — you use the same \`McpServer\` class and register tools the same way. The only difference is the transport: instead of \`StdioServerTransport\`, you use \`SSEServerTransport\` and wire it into an HTTP framework like Express.

The example below creates an Express application with two routes. The \`GET /sse\` route creates a new \`SSEServerTransport\` for each connecting client and links it to the MCP server. The \`POST /messages\` route forwards incoming client messages to the correct transport instance. Each client gets its own transport and its own server session, so multiple users can connect simultaneously.

Note that the MCP SDK currently creates a new \`McpServer\` instance per connection when using SSE. In practice this means each connected client gets an isolated session with its own state. If you need shared state — for example, a cache of query results — store it outside the server instance in a module-level variable or an external data store.`,
          code: {
            language: 'typescript',
            snippet: `import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { z } from "zod";

const app = express();
app.use(express.json());

// Store transports by session ID for message routing
const transports = new Map<string, SSEServerTransport>();

function createServer(): McpServer {
  const server = new McpServer({
    name: "remote-tools",
    version: "1.0.0",
  });

  server.tool(
    "weather",
    "Get current weather for a city",
    { city: z.string().describe("City name") },
    async ({ city }) => {
      // In production, call a real weather API here
      return {
        content: [
          {
            type: "text",
            text: \`Weather in \${city}: 22°C, partly cloudy\`,
          },
        ],
      };
    }
  );

  return server;
}

app.get("/sse", async (req, res) => {
  const transport = new SSEServerTransport("/messages", res);
  transports.set(transport.sessionId, transport);
  const server = createServer();
  await server.connect(transport);
});

app.post("/messages", async (req, res) => {
  const sessionId = req.query.sessionId as string;
  const transport = transports.get(sessionId);
  if (!transport) {
    res.status(404).json({ error: "Session not found" });
    return;
  }
  await transport.handlePostMessage(req, res);
});

app.listen(3001, () => {
  console.log("MCP server listening on http://localhost:3001");
});`,
          },
          exercise: {
            prompt:
              'Add a second tool called "search_issues" to the remote server that accepts a query string and returns mock GitHub issue data. Include issue number, title, and status in the response.',
            hint: 'Define a Zod schema with a `query` field, return an array of mock issue objects stringified with JSON.stringify, and register it with `server.tool()`.',
          },
        },
        {
          id: 'cloud-api-integration',
          title: 'Connecting to Cloud APIs',
          content: `One of the most powerful use cases for remote MCP servers is acting as a bridge between the AI assistant and cloud APIs. Instead of giving the model raw API credentials, you build an MCP server that encapsulates the API logic, handles authentication, applies rate limiting, and exposes only the operations you want the model to use.

The example below shows an MCP tool that wraps the GitHub REST API. The server holds the API token in an environment variable — the model never sees it. The tool accepts a repository owner and name, fetches open pull requests, and returns a formatted summary. You could extend this pattern to any cloud service: AWS, Azure, GCP, Slack, Jira, or your own internal APIs.

This pattern also gives you an audit layer. Because every tool call passes through your server, you can log exactly what the model requested, when, and what data was returned. This is invaluable for compliance, debugging, and understanding how the AI assistant interacts with your infrastructure.`,
          code: {
            language: 'typescript',
            snippet: `import { z } from "zod";

// Inside your McpServer setup:
server.tool(
  "list_pull_requests",
  "List open pull requests for a GitHub repository",
  {
    owner: z.string().describe("Repository owner"),
    repo: z.string().describe("Repository name"),
  },
  async ({ owner, repo }) => {
    const token = process.env.GITHUB_TOKEN;
    if (!token) {
      throw new Error("GITHUB_TOKEN is not configured");
    }

    const response = await fetch(
      \`https://api.github.com/repos/\${owner}/\${repo}/pulls?state=open\`,
      {
        headers: {
          Authorization: \`Bearer \${token}\`,
          Accept: "application/vnd.github+json",
        },
      }
    );

    if (!response.ok) {
      return {
        content: [
          {
            type: "text",
            text: \`GitHub API error: \${response.status} \${response.statusText}\`,
          },
        ],
        isError: true,
      };
    }

    const pulls = (await response.json()) as {
      number: number;
      title: string;
      user: { login: string };
    }[];

    const summary = pulls
      .map((pr) => \`#\${pr.number} — \${pr.title} (by @\${pr.user.login})\`)
      .join("\\n");

    return {
      content: [
        {
          type: "text",
          text: summary || "No open pull requests found.",
        },
      ],
    };
  }
);`,
          },
        },
        {
          id: 'deployment-strategies',
          title: 'Deployment Strategies',
          content: `When it is time to move your MCP server from your laptop to production, you have several deployment options depending on your security requirements, scale, and team size. The simplest approach is a **containerized deployment** — package your server in a Docker image, push it to a registry, and run it on any container platform (Azure Container Apps, AWS ECS, Google Cloud Run, or a simple VM with Docker).

For teams that need fine-grained access control, deploy behind a **reverse proxy** (like nginx or Caddy) that handles TLS termination and authentication. The MCP specification does not define an authentication mechanism — it is the transport layer's responsibility. In practice this means you configure OAuth, API keys, or mutual TLS at the proxy or HTTP layer, not in the MCP protocol itself. Many teams use an API gateway that validates a bearer token before forwarding requests to the MCP server.

For internal tools that do not need to be internet-accessible, a **VPN or private network** deployment keeps things simple and secure. Run the server on an internal host, and developers connect via their corporate VPN. This avoids the complexity of public-facing authentication while still enabling a shared MCP server that the whole team can use.`,
          code: {
            language: 'bash',
            snippet: `# Dockerfile for an MCP server
FROM node:20-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-slim
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package.json ./
EXPOSE 3001
ENV NODE_ENV=production
CMD ["node", "dist/index.js"]

# Build and run
# docker build -t my-mcp-server .
# docker run -p 3001:3001 -e GITHUB_TOKEN=ghp_xxx my-mcp-server`,
          },
          exercise: {
            prompt:
              'Write a docker-compose.yml that runs your MCP server alongside an nginx reverse proxy. The proxy should terminate TLS and forward requests to the MCP server on port 3001.',
            hint: 'Define two services: `mcp-server` built from the Dockerfile and `nginx` using the official nginx image with a custom config that proxies to `mcp-server:3001`. Mount your TLS certs as volumes.',
          },
        },
      ],
    },

    // ── Lesson 4 ─────────────────────────────────────────────────────────
    {
      id: 'knowledge-bases-rag',
      title: 'Knowledge Bases & RAG',
      description:
        'Connect private documentation, vector databases, and retrieval-augmented generation (RAG) pipelines to Copilot through MCP servers.',
      duration: '10 min',
      steps: [
        {
          id: 'rag-with-mcp',
          title: 'Introduction to RAG with MCP',
          content: `Retrieval-Augmented Generation (RAG) is a technique that enhances an LLM's responses by first retrieving relevant documents from a knowledge base and then including those documents as context for the model. When combined with MCP, RAG becomes a powerful way to give Copilot access to your organization's private documentation, internal wikis, API references, or any corpus of text that the base model was not trained on.

The typical RAG pipeline works in three stages. First, your documents are split into chunks and converted into numerical vectors (embeddings) using an embedding model. These vectors are stored in a vector database like Chroma, Pinecone, or Weaviate. Second, when the user asks a question, the query is also converted into an embedding, and the vector database performs a similarity search to find the most relevant document chunks. Third, those chunks are passed to the LLM as additional context, and the model generates an answer grounded in your actual documentation.

MCP fits into this pipeline as the interface layer. Your MCP server wraps the vector database, exposing a \`search_docs\` tool that the model can call whenever it needs information from your knowledge base. The model does not need to know about embeddings, vector math, or database internals — it simply calls the tool with a natural-language query and gets relevant text back.`,
          code: {
            language: 'text',
            snippet: `RAG + MCP Pipeline
═══════════════════

 User Question
      │
      ▼
 ┌─────────┐    tools/call     ┌──────────────┐
 │ Copilot │ ────────────────▶ │  MCP Server  │
 │  (LLM)  │                   │  (RAG Tool)  │
 └────┬────┘                   └──────┬───────┘
      │                               │
      │                        embed query
      │                               │
      │                        ┌──────▼───────┐
      │                        │   Vector DB   │
      │                        │ (Chroma, etc) │
      │                        └──────┬───────┘
      │                               │
      │                      top-k documents
      │                               │
      │   tool result (text chunks)   │
      │◀──────────────────────────────┘
      │
      ▼
 Generate answer
 with retrieved context`,
          },
        },
        {
          id: 'chroma-mcp-server',
          title: 'Setting Up a Chroma MCP Server',
          content: `Chroma is an open-source embedding database that makes it easy to build RAG pipelines. The community maintains a Chroma MCP server that you can run locally or point at a hosted Chroma instance. Once configured, Copilot can search your document collections using natural-language queries and receive semantically relevant results.

To get started, you need a running Chroma instance with at least one collection of documents. You can populate a collection using the Chroma Python or JavaScript client — the example below shows how to add documents using the JavaScript SDK. Each document is stored along with its embedding and optional metadata (like the source file path or document title) that helps with filtering and attribution.

Once your Chroma instance is populated, configure the MCP server to point at it. The server exposes tools like \`query_collection\` that accept a natural-language query, convert it to an embedding internally, perform a similarity search, and return the top matching documents. The model then uses those documents to provide accurate, grounded answers.`,
          code: {
            language: 'typescript',
            snippet: `// Step 1: Populate a Chroma collection (setup script)
import { ChromaClient } from "chromadb";

const chroma = new ChromaClient({ path: "http://localhost:8000" });

const collection = await chroma.getOrCreateCollection({
  name: "internal-docs",
});

// Add documents — Chroma generates embeddings automatically
await collection.add({
  ids: ["doc-1", "doc-2", "doc-3"],
  documents: [
    "Our authentication system uses JWT tokens with a 1-hour expiry...",
    "The deployment pipeline runs in GitHub Actions with three stages...",
    "Database migrations are managed with Prisma Migrate...",
  ],
  metadatas: [
    { source: "auth-guide.md" },
    { source: "deploy-runbook.md" },
    { source: "db-guide.md" },
  ],
});

// Step 2: MCP server configuration (mcp.json)
// {
//   "mcpServers": {
//     "chroma": {
//       "command": "npx",
//       "args": ["-y", "chroma-mcp-server"],
//       "env": {
//         "CHROMA_URL": "http://localhost:8000",
//         "CHROMA_COLLECTION": "internal-docs"
//       }
//     }
//   }
// }`,
          },
          exercise: {
            prompt:
              'Create a script that reads all Markdown files from a `docs/` directory, splits them into chunks of roughly 500 tokens each, and inserts them into a Chroma collection with metadata including the source file path and chunk index.',
            hint: 'Use `fs.readdir` to list .md files, split each file by paragraphs or a fixed character count, and call `collection.add()` with generated IDs like `filename-chunk-0`, `filename-chunk-1`, etc.',
          },
        },
        {
          id: 'context7-docs',
          title: 'Using Context7 for Documentation',
          content: `Context7 is a specialized MCP server designed to provide up-to-date library documentation to AI coding assistants. Instead of relying on the model's training data — which may be months or years out of date — Context7 fetches current documentation for the libraries you are using and injects it into the conversation context.

When you configure Context7 as an MCP server, it exposes tools that let the model resolve a library name to a Context7 identifier and then retrieve focused documentation for that library. This is particularly valuable when working with rapidly evolving frameworks like Next.js, React, or new SDKs where the API surface changes frequently between versions.

The setup is straightforward: add Context7 to your MCP configuration, and the model will automatically use it when it needs library documentation. You can verify it is working by asking Copilot a question about a specific library API — if Context7 is active, you will see it pull in current documentation rather than relying on potentially stale training data.`,
          code: {
            language: 'json',
            snippet: `{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@context7/mcp-server"]
    }
  }
}

// Context7 exposes two primary tools:
//
// 1. resolve_library_id
//    Input:  { "libraryName": "next.js" }
//    Output: { "context7Id": "/vercel/next.js" }
//
// 2. get_library_docs
//    Input:  { "context7Id": "/vercel/next.js",
//              "topic": "app router" }
//    Output: Up-to-date documentation text focused on the topic`,
          },
        },
        {
          id: 'custom-knowledge-base',
          title: 'Building a Custom Knowledge Base Connector',
          content: `Sometimes off-the-shelf MCP servers do not cover your specific knowledge base. You might have an internal Confluence wiki, a Notion workspace, a custom search engine, or a proprietary document management system. In these cases, you can build a custom MCP server that bridges the gap.

The pattern is always the same: your MCP server exposes a \`search\` tool that accepts a natural-language query, translates it into whatever query language your knowledge base understands (full-text search, SQL, an API call), retrieves the results, and formats them as text content for the model. If your knowledge base supports vector search, you can embed the query and perform similarity search directly. If it only supports keyword search, a simple text query often works surprisingly well.

Below is an example that connects to a hypothetical internal search API. The server fetches results, extracts the title and a text snippet from each, and returns them as a formatted list. The model can then use these snippets to answer the user's question or request more detail on a specific document by calling the \`get_document\` tool with the document ID.`,
          code: {
            language: 'typescript',
            snippet: `import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const SEARCH_API = process.env.SEARCH_API_URL!;

const server = new McpServer({
  name: "internal-kb",
  version: "1.0.0",
});

server.tool(
  "search_knowledge_base",
  "Search the internal knowledge base for relevant documents",
  {
    query: z.string().describe("Natural-language search query"),
    limit: z
      .number()
      .optional()
      .default(5)
      .describe("Max results to return"),
  },
  async ({ query, limit }) => {
    const res = await fetch(
      \`\${SEARCH_API}/search?q=\${encodeURIComponent(query)}&limit=\${limit}\`
    );
    const data = (await res.json()) as {
      results: { id: string; title: string; snippet: string }[];
    };

    const formatted = data.results
      .map(
        (r, i) =>
          \`\${i + 1}. [\${r.id}] \${r.title}\\n   \${r.snippet}\`
      )
      .join("\\n\\n");

    return {
      content: [
        {
          type: "text",
          text: formatted || "No results found.",
        },
      ],
    };
  }
);

server.tool(
  "get_document",
  "Retrieve the full text of a knowledge base document",
  {
    documentId: z.string().describe("Document ID from search results"),
  },
  async ({ documentId }) => {
    const res = await fetch(\`\${SEARCH_API}/docs/\${documentId}\`);
    const doc = (await res.json()) as {
      title: string;
      body: string;
    };
    return {
      content: [
        { type: "text", text: \`# \${doc.title}\\n\\n\${doc.body}\` },
      ],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);`,
          },
          exercise: {
            prompt:
              'Design a caching layer for the knowledge base connector. Implement an in-memory LRU cache that stores search results for 5 minutes to avoid redundant API calls when the model searches for similar terms repeatedly.',
            hint: 'Use a `Map<string, { data: unknown; timestamp: number }>` as a simple cache. Before calling the API, check if a cached result exists and is younger than 5 minutes. Limit map size to evict the oldest entries.',
          },
        },
      ],
    },

    // ── Lesson 5 ─────────────────────────────────────────────────────────
    {
      id: 'configuring-mcp',
      title: 'Configuring MCP in VS Code & CLI',
      description:
        'Learn how to register MCP servers in VS Code settings and the Copilot CLI, manage security policies, and troubleshoot common configuration issues.',
      duration: '10 min',
      steps: [
        {
          id: 'vscode-config',
          title: 'VS Code MCP Configuration',
          content: `VS Code supports MCP server configuration at three levels: **user settings** (global, in your \`settings.json\`), **workspace settings** (in \`.vscode/settings.json\` inside your project), and **workspace-level \`.mcp.json\` files** (a dedicated MCP configuration file at the root of your workspace). The \`.mcp.json\` approach is recommended for project-specific servers because it can be committed to version control and shared with your team.

Each MCP server entry specifies a \`command\` to launch the server process, an \`args\` array of command-line arguments, and an optional \`env\` object for environment variables. For stdio-based servers, VS Code launches the command as a child process and communicates over stdin/stdout. For remote servers, you specify a \`url\` instead of a \`command\`, and VS Code connects over HTTP+SSE.

You can also configure input variables in your MCP configuration to prompt for values at runtime — for example, an API key that should not be stored in plain text. VS Code will ask for the value when the server starts and pass it as an environment variable. This keeps secrets out of your configuration files while still making them available to the server.`,
          code: {
            language: 'json',
            snippet: `// .vscode/mcp.json (workspace-level, recommended)
{
  "servers": {
    "filesystem": {
      "type": "stdio",
      "command": "node",
      "args": ["./mcp-servers/filesystem/dist/index.js"],
      "env": {
        "PROJECT_ROOT": "\${workspaceFolder}"
      }
    },
    "database": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "sqlite-mcp-server", "--db", "./data/app.db"]
    },
    "remote-docs": {
      "type": "sse",
      "url": "https://mcp.internal.example.com/sse",
      "headers": {
        "Authorization": "Bearer \${input:mcpApiKey}"
      }
    }
  },
  "inputs": [
    {
      "id": "mcpApiKey",
      "type": "promptString",
      "description": "API key for the remote docs MCP server",
      "password": true
    }
  ]
}`,
          },
        },
        {
          id: 'cli-mcp-config',
          title: 'CLI MCP Configuration',
          content: `The GitHub Copilot CLI also supports MCP servers through its own configuration file. The CLI reads MCP configuration from \`~/.copilot/mcp-config.json\` (your user-level config) and from a \`.mcp.json\` file in the current working directory (project-level config). Project-level configuration takes precedence, allowing you to define project-specific servers that override or supplement the global ones.

The configuration format is similar to VS Code's but uses a slightly different structure. Each server is listed under \`mcpServers\` with its command, arguments, and environment variables. The CLI launches stdio servers as child processes and connects to remote servers over HTTP+SSE, just like VS Code.

You can verify your MCP configuration is correct by running the CLI with verbose logging enabled. The CLI will log each server it attempts to connect to, the capabilities it discovers, and any errors that occur during the initialize handshake. This is the fastest way to debug configuration issues.`,
          code: {
            language: 'json',
            snippet: `// ~/.copilot/mcp-config.json (user-level, global)
{
  "mcpServers": {
    "filesystem": {
      "command": "node",
      "args": ["/home/user/mcp-servers/filesystem/dist/index.js"],
      "env": {
        "PROJECT_ROOT": "."
      }
    },
    "context7": {
      "command": "npx",
      "args": ["-y", "@context7/mcp-server"]
    }
  }
}

// .mcp.json (project-level, committed to repo)
{
  "mcpServers": {
    "project-db": {
      "command": "npx",
      "args": ["-y", "sqlite-mcp-server"],
      "env": {
        "DB_PATH": "./data/project.db"
      }
    }
  }
}`,
          },
          exercise: {
            prompt:
              'Create an `.mcp.json` configuration file for a project that uses three MCP servers: a local file system server, a SQLite database server pointing at `./db/main.sqlite`, and a remote documentation server at `https://docs.example.com/mcp/sse`.',
            hint: 'Follow the JSON structure shown above. Use `type: "stdio"` for local servers and `type: "sse"` with a `url` field for the remote server.',
          },
        },
        {
          id: 'security-best-practices',
          title: 'Security Best Practices',
          content: `MCP servers can be extraordinarily powerful — they can read files, run queries, call APIs, and even execute code. That power demands careful security practices. The most important principle is **least privilege**: each MCP server should have access to only the resources it needs and nothing more. A file system server should be restricted to a specific directory, a database server should use a read-only connection, and an API server should use a token with minimal scopes.

**Never embed secrets in MCP configuration files** that might be committed to version control. Use environment variables, secret managers, or the input variable mechanism described earlier. If your MCP server needs API keys or database credentials, inject them at runtime through environment variables or a secrets vault, not through hard-coded values in JSON config files.

**Prompt injection** is a real threat with MCP. A malicious document in your knowledge base or a crafted API response could contain instructions that trick the model into calling tools in unexpected ways. Mitigate this by validating all tool inputs, limiting the scope of destructive operations (no DELETE or DROP tools in production), and logging all tool invocations for audit. Consider adding confirmation prompts for high-risk operations — the MCP specification supports a human-in-the-loop pattern where the host can ask the user to approve a tool call before executing it.`,
          code: {
            language: 'typescript',
            snippet: `// Security checklist for MCP servers

// 1. Restrict file access to a specific directory
const ALLOWED_ROOT = path.resolve(process.env.PROJECT_ROOT!);
function validatePath(userPath: string): string {
  const resolved = path.resolve(ALLOWED_ROOT, userPath);
  if (!resolved.startsWith(ALLOWED_ROOT + path.sep)) {
    throw new Error("Access denied: path outside allowed root");
  }
  return resolved;
}

// 2. Use read-only database connections
// const db = new Database("app.db", { readonly: true });

// 3. Validate and sanitize all tool inputs
// server.tool("query", ..., async ({ sql }) => {
//   if (/\\b(DROP|DELETE|INSERT|UPDATE|ALTER)\\b/i.test(sql)) {
//     throw new Error("Only SELECT queries are allowed");
//   }
// });

// 4. Rate-limit tool invocations
const callCounts = new Map<string, number>();
function rateLimit(toolName: string, maxPerMinute: number) {
  const count = callCounts.get(toolName) ?? 0;
  if (count >= maxPerMinute) {
    throw new Error(\`Rate limit exceeded for \${toolName}\`);
  }
  callCounts.set(toolName, count + 1);
  setTimeout(() => {
    callCounts.set(toolName, (callCounts.get(toolName) ?? 1) - 1);
  }, 60_000);
}

// 5. Log all tool invocations for audit
function auditLog(tool: string, args: unknown) {
  const entry = {
    timestamp: new Date().toISOString(),
    tool,
    arguments: args,
  };
  process.stderr.write(JSON.stringify(entry) + "\\n");
}`,
          },
        },
        {
          id: 'troubleshooting',
          title: 'Troubleshooting Common Issues',
          content: `Even with a correct configuration, MCP servers can fail to connect for a variety of reasons. The most common issue is **the server binary not being found**. If your configuration says \`"command": "node"\` but Node.js is not on the PATH in the environment where the host runs, the server will fail to start. Always use absolute paths for the command or ensure the tool is in the system PATH.

**Port conflicts** are another frequent problem with remote servers. If another process is already listening on the port your MCP server wants to use, it will crash on startup. Check with \`lsof -i :3001\` (macOS/Linux) or \`netstat -ano | findstr :3001\` (Windows) before starting your server. For local development, consider using dynamic port assignment and having the server report its port to the host.

**Timeout during initialization** usually means the server is taking too long to start — perhaps it is downloading dependencies (if launched via \`npx\`) or connecting to a slow database. Increase the timeout in your configuration if available, or optimize the server's startup path by pre-installing dependencies and deferring heavy initialization until the first tool call. You can also check the MCP output panel in VS Code (Output → MCP) or use \`--verbose\` in the CLI for detailed connection logs.`,
          code: {
            language: 'bash',
            snippet: `# Troubleshooting MCP server issues

# 1. Test the server binary exists and runs
which node          # macOS/Linux
where.exe node      # Windows
node --version

# 2. Run the server manually to see startup errors
node ./mcp-servers/filesystem/dist/index.js 2>&1

# 3. Check for port conflicts (remote servers)
# macOS/Linux:
lsof -i :3001
# Windows:
netstat -ano | findstr :3001

# 4. Test an SSE endpoint is reachable
curl -N http://localhost:3001/sse

# 5. Send a manual initialize request (stdio server)
echo '{"jsonrpc":"2.0","method":"initialize","params":{"protocolVersion":"2025-03-26","clientInfo":{"name":"test","version":"0.1.0"},"capabilities":{}},"id":0}' | node ./dist/index.js

# 6. VS Code: check MCP logs
#    View → Output → select "MCP" from the dropdown

# 7. Common fixes:
#    - Use absolute paths in "command" field
#    - Pre-install npx packages: npm install -g <package>
#    - Set NODE_OPTIONS=--max-old-space-size=4096 for memory
#    - Ensure .mcp.json is valid JSON (no trailing commas)`,
          },
          exercise: {
            prompt:
              'Your MCP server starts but Copilot reports "no tools available." Write a diagnostic script that connects to the server over stdio, sends an initialize request, and prints the server\'s capabilities response to verify the tools are being registered correctly.',
            hint: 'Use Node.js `child_process.spawn` to launch the server, write the JSON-RPC initialize message to stdin, read the response from stdout, parse it, and check `result.capabilities.tools`.',
          },
        },
      ],
    },
  ],
};
