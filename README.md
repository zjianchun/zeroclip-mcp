# zeroclip-mcp

[![ZeroClip MCP connector](https://glama.ai/mcp/connectors/app.zeroclip/zero-clip/badges/score.svg)](https://glama.ai/mcp/connectors/app.zeroclip/zero-clip)

Official Model Context Protocol (MCP) server proxy for [ZeroClip](https://zeroclip.app). Turn long-form YouTube, Twitch, Kick, TikTok, Vimeo, X, and Google Drive videos into watermark-free 9:16 vertical Shorts, Reels, and TikToks directly from Claude Desktop, Cursor, Windsurf, or any MCP-compatible AI agent.

- **Hosted Streamable HTTP Endpoint:** `https://zeroclip.app/api/mcp`
- **Glama Connector Listing:** [ZeroClip on Glama](https://glama.ai/mcp/connectors/app.zeroclip/zero-clip)
- **Official MCP Registry ID:** `io.github.zjianchun/zeroclip-mcp`
- **API Keys & Interactive Setup:** [https://zeroclip.app/mcp](https://zeroclip.app/mcp)
- **REST API v1 Reference:** [https://zeroclip.app/api](https://zeroclip.app/api)
- **Pay-As-You-Go Credit Packs:** [https://zeroclip.app/pricing](https://zeroclip.app/pricing)

## Quick Start

### Option 1: Hosted Streamable HTTP (Recommended)

Clients that support Streamable HTTP MCP servers natively can connect directly with zero local installation:

- **URL:** `https://zeroclip.app/api/mcp`
- **Header:** `Authorization: Bearer YOUR_ZEROCLIP_API_KEY`

### Option 2: Local Stdio Proxy via `npx`

For desktop clients that require a stdio command (Claude Desktop, Cursor, Windsurf):

```bash
ZEROCLIP_API_KEY=zc_live_your_key npx -y github:zjianchun/zeroclip-mcp
```

`zeroclip-mcp` has zero runtime dependencies and uses built-in Node.js 18+ `fetch` and `readline`. Discovery methods (`initialize`, `tools/list`, and `ping`) work without an API key; tool execution requires `ZEROCLIP_API_KEY`.

### Option 3: Docker Container (GHCR)

```bash
docker run --rm -i -e ZEROCLIP_API_KEY=zc_live_your_key ghcr.io/zjianchun/zeroclip-mcp:latest
```

## Client Configuration

Set `ZEROCLIP_API_KEY` (generated at [https://zeroclip.app/mcp](https://zeroclip.app/mcp)) in your shell or client environment.

### Codex

```bash
codex plugin marketplace add https://github.com/zjianchun/zeroclip-mcp.git --ref main
codex plugin marketplace list
codex plugin add zeroclip@zeroclip
```

### Claude Code

```bash
claude plugin marketplace add https://github.com/zjianchun/zeroclip-mcp.git#main
claude plugin install zeroclip@zeroclip
```

### Gemini CLI

```bash
gemini extensions install https://github.com/zjianchun/zeroclip-mcp
```

### Google Antigravity

```bash
agy plugin install https://github.com/zjianchun/zeroclip-mcp/tree/main/antigravity
```

### Claude Desktop

Add this entry to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "zeroclip": {
      "command": "npx",
      "args": ["-y", "github:zjianchun/zeroclip-mcp"],
      "env": {
        "ZEROCLIP_API_KEY": "YOUR_ZEROCLIP_API_KEY"
      }
    }
  }
}
```

### Cursor

Add this entry to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "zeroclip": {
      "url": "https://zeroclip.app/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_ZEROCLIP_API_KEY"
      }
    }
  }
}
```

Or use the stdio transport in Cursor if preferred:

```json
{
  "mcpServers": {
    "zeroclip": {
      "command": "npx",
      "args": ["-y", "github:zjianchun/zeroclip-mcp"],
      "env": {
        "ZEROCLIP_API_KEY": "YOUR_ZEROCLIP_API_KEY"
      }
    }
  }
}
```

### Windsurf

Add this entry to `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "zeroclip": {
      "command": "npx",
      "args": ["-y", "github:zjianchun/zeroclip-mcp"],
      "env": {
        "ZEROCLIP_API_KEY": "YOUR_ZEROCLIP_API_KEY"
      }
    }
  }
}
```

### n8n Workflow Automation

Import [`examples/n8n-zeroclip-workflow.json`](./examples/n8n-zeroclip-workflow.json) into n8n and replace `YOUR_ZEROCLIP_API_KEY` in the HTTP Request nodes. You can swap the Manual Trigger for an RSS Feed Trigger or YouTube channel trigger to clip new uploads automatically.

## Available MCP Tools

| Tool | Cost | Description |
| --- | --- | --- |
| `generate_clips` | 1 credit / source min | Render 1 to 8 watermark-free vertical/square/landscape clips with auto-reframe, 12 caption styles, 31-language caption translation, 6 hook banners, silence removal, voice enhancement, BGM, and **2-Min Smart Recap** (`smart_recap=true`, `recap_chapters=true`, paid accounts). Unused minutes are auto-refunded. |
| `rerender_clip` | 0 credits (30/day) | Re-render an existing clip with updated start/end trim, edited transcript words, caption style, hook text, layout, or aspect ratio at zero extra credit cost. |
| `export_project` | 0 credits (Paid, 30/day) | Export an editable **CapCut draft + Premiere Pro XML + SRT** `.zip` bundle for any clip within 72 hours. |
| `get_job_status` | 0 credits | Poll a running job by ID for stage, progress percentage, rendered MP4 URLs, SRT URLs, and automatic partial-credit refund status. |
| `list_jobs` | 0 credits | List your latest 20 rendering and highlight jobs with status and timestamps. |
| `youtube_highlights` | 0 credits (20/day) | Extract viral highlight candidates, hooks, and timestamps from a public YouTube URL without rendering video. |
| `check_credits` | 0 credits | Check your remaining paid credits, bonus credits, paid member status, and billing rate (`1 credit = 1 source minute`). |

## Credit Pricing

ZeroClip uses pay-as-you-go credit packs that never expire and never auto-renew. Generate your API key at [https://zeroclip.app/mcp](https://zeroclip.app/mcp) and view packs at [https://zeroclip.app/pricing](https://zeroclip.app/pricing):

- **Sign-in Welcome Bonus:** 30 free credits upon Google sign-in.
- **Billing Rate:** `1 credit = 1 source minute` for standard clipping. Failed jobs are refunded automatically, and unused pre-authorized minutes are refunded as soon as rendering finishes.
- **0-Credit Operations:** `rerender_clip`, `youtube_highlights`, `get_job_status`, `list_jobs`, and `check_credits` spend zero credits.
- **Packs:** Trial Pack (`$3.90` / 50 credits), Starter (`$9.90`), Creator (`$19.90`), and Agency (`$49.90`).

## Environment Variables

- `ZEROCLIP_API_KEY`: Your ZeroClip Bearer key (`zc_live_...`). Optional for `initialize`, `tools/list`, and `ping`.
- `ZEROCLIP_MCP_URL`: Override endpoint URL (defaults to `https://zeroclip.app/api/mcp`).

## Development

```bash
npm install
npm run build
node dist/index.js --version
node dist/index.js --help
```

## License

MIT. See [LICENSE](./LICENSE).
