# The-Brain

MCP Brain Server - Company Memory + Tools for Claude Desktop & Claude Code.

## Features

- **Memory Store/Search**: Store decisions, notes, code snippets, architecture decisions
- **Audit Log**: Track all actions for compliance
- **Projects**: Organize memories by project
- **Multi-tenant ready**: orgId/userId/projectId scoping

## Quick Start

```bash
# Install dependencies
npm_config_python=/usr/local/bin/python3.12 npm install

# Build
npm run build

# Run HTTP server (for Dashboard/API)
npm start
# Server runs on http://127.0.0.1:7071

# Run MCP STDIO server (for Claude Desktop)
npm run start:stdio
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Health check |
| GET | /api/projects | List projects |
| POST | /api/projects | Create project |
| POST | /api/memory/store | Store a memory |
| POST | /api/memory/search | Search memories |
| GET | /api/memory/recent | Get recent memories |
| GET | /api/memory/stats | Get memory statistics |
| POST | /api/audit/log | Log audit event |
| GET | /api/audit | List audit events |

## Context Headers (v1)

For multi-tenant use, pass these headers:
- `x-org-id`: Organization ID
- `x-user-id`: User ID
- `x-user-role`: Role (admin/user/viewer)
- `x-project-id`: Project ID

Default values are used if headers are missing.

## Claude Desktop Setup

Add to your Claude Desktop config (`~/Library/Application Support/Claude/claude_desktop_config.json` on macOS):

```json
{
  "mcpServers": {
    "the-brain": {
      "command": "node",
      "args": ["/Users/YOUR_USERNAME/activi-dev-repos/The-Brain/dist/mcp-stdio.js"],
      "env": {
        "SQLITE_PATH": "/Users/YOUR_USERNAME/activi-dev-repos/The-Brain/data/brain.sqlite"
      }
    }
  }
}
```

Replace `YOUR_USERNAME` with your actual username.

### Available MCP Tools

After connecting, Claude Desktop can use:

| Tool | Description |
|------|-------------|
| `memory_store` | Store a memory (type, content, tags) |
| `memory_search` | Search memories by query |
| `memory_recent` | Get recent memories |
| `memory_stats` | Get memory statistics |
| `project_list` | List all projects |
| `audit_log` | Log an audit event |

### Example Prompts for Claude

```
"Store this decision: We use JWT with 15min access token and 7 day refresh token"

"Search my memories for JWT configuration"

"List all projects"

"What decisions have we made about authentication?"
```

## Claude Code CLI Setup

For Claude Code, add to your `.claude/settings.json`:

```json
{
  "mcpServers": {
    "the-brain": {
      "command": "node",
      "args": ["/path/to/The-Brain/dist/mcp-stdio.js"]
    }
  }
}
```

## OpenAI / Codex Integration

For OpenAI Function Calling or Codex, use the tool definitions from `openai-tools.json`:

```javascript
const tools = require('./openai-tools.json').tools;

const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [...],
  tools: tools,
  tool_choice: "auto"
});
```

Then execute the tool calls against the HTTP API.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| BRAIN_PORT | 7071 | HTTP server port |
| SQLITE_PATH | ./data/brain.sqlite | SQLite database path |

## Memory Types

- `decision`: Important decisions made
- `context`: Project context/background
- `note`: General notes
- `code_snippet`: Code examples
- `architecture`: Architecture decisions
- `config`: Configuration details
- `error`: Known errors and their causes
- `solution`: Solutions to problems

## Development

```bash
# Run with hot reload (requires nodemon)
npm run dev

# Run STDIO server in dev mode
npm run dev:stdio
```

## License

MIT - activi-dev
