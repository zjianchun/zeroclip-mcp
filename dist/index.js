#!/usr/bin/env node
import * as readline from "node:readline";
const VERSION = "1.0.0";
const DEFAULT_MCP_URL = "https://zeroclip.app/api/mcp";
function printHelp() {
    const lines = [
        `zeroclip-mcp v${VERSION}`,
        "",
        "Zero-dependency stdio-to-HTTP Model Context Protocol (MCP) proxy for ZeroClip.",
        "",
        "Usage:",
        "  npx -y zeroclip-mcp [options]",
        "",
        "Options:",
        "  -h, --help       Show this help message and exit",
        "  -v, --version    Print version and exit",
        "",
        "Environment Variables:",
        "  ZEROCLIP_API_KEY   Optional Bearer API key (zc_live_...) for tool execution.",
        "                     Not required for initialize, tools/list, or ping.",
        `  ZEROCLIP_MCP_URL   Hosted MCP endpoint (default: ${DEFAULT_MCP_URL})`,
        "",
        "Docs & Keys:",
        "  https://zeroclip.app/mcp",
        "  https://zeroclip.app/api",
    ];
    process.stdout.write(lines.join("\n") + "\n");
}
const args = process.argv.slice(2);
if (args.includes("--version") || args.includes("-v")) {
    process.stdout.write(`${VERSION}\n`);
    process.exit(0);
}
if (args.includes("--help") || args.includes("-h")) {
    printHelp();
    process.exit(0);
}
const mcpUrl = (process.env.ZEROCLIP_MCP_URL || DEFAULT_MCP_URL).trim();
const apiKey = (process.env.ZEROCLIP_API_KEY || "").trim();
function writeJsonLine(payload) {
    process.stdout.write(JSON.stringify(payload) + "\n");
}
function writeJsonRpcError(id, code, message) {
    writeJsonLine({
        jsonrpc: "2.0",
        id,
        error: { code, message },
    });
}
function extractSsePayloads(body) {
    const results = [];
    const blocks = body.split(/\r?\n\r?\n/);
    for (const block of blocks) {
        const dataLines = block
            .split(/\r?\n/)
            .filter((line) => line.startsWith("data:"))
            .map((line) => line.slice(5).trim())
            .filter(Boolean);
        if (dataLines.length > 0) {
            results.push(dataLines.join("\n"));
        }
    }
    return results;
}
async function forwardLine(rawLine) {
    const trimmed = rawLine.trim();
    if (!trimmed)
        return;
    let parsed;
    try {
        parsed = JSON.parse(trimmed);
    }
    catch {
        writeJsonRpcError(null, -32700, "Parse error: invalid JSON-RPC payload");
        return;
    }
    const hasId = parsed !== null &&
        typeof parsed === "object" &&
        Object.prototype.hasOwnProperty.call(parsed, "id") &&
        parsed.id !== undefined;
    const reqId = hasId ? (parsed.id ?? null) : null;
    const headers = {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "User-Agent": `zeroclip-mcp/${VERSION}`,
    };
    if (apiKey) {
        headers.Authorization = `Bearer ${apiKey}`;
    }
    let response;
    try {
        response = await fetch(mcpUrl, {
            method: "POST",
            headers,
            body: trimmed,
        });
    }
    catch (err) {
        const detail = err instanceof Error ? err.message : String(err);
        if (hasId) {
            writeJsonRpcError(reqId, -32603, `Network error reaching ${mcpUrl}: ${detail}`);
        }
        else {
            process.stderr.write(`[zeroclip-mcp] notification delivery failed: ${detail}\n`);
        }
        return;
    }
    // Notifications or 202/204 empty responses should not emit empty stdout lines
    if (response.status === 202 || response.status === 204) {
        return;
    }
    const text = (await response.text()).trim();
    if (!text) {
        if (!response.ok && hasId) {
            writeJsonRpcError(reqId, -32603, `Upstream MCP returned HTTP ${response.status}`);
        }
        return;
    }
    if (!hasId) {
        // JSON-RPC notifications must not produce a stdout reply
        return;
    }
    const contentType = (response.headers.get("content-type") || "").toLowerCase();
    if (contentType.includes("text/event-stream")) {
        const payloads = extractSsePayloads(text);
        for (const payload of payloads) {
            try {
                writeJsonLine(JSON.parse(payload));
            }
            catch {
                process.stdout.write(payload + "\n");
            }
        }
        return;
    }
    try {
        const data = JSON.parse(text);
        writeJsonLine(data);
    }
    catch {
        if (!response.ok) {
            writeJsonRpcError(reqId, -32603, `HTTP ${response.status}: ${text.slice(0, 300)}`);
        }
        else {
            writeJsonRpcError(reqId, -32603, "Invalid JSON received from upstream MCP server");
        }
    }
}
let queue = Promise.resolve();
const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
});
rl.on("line", (line) => {
    queue = queue.then(() => forwardLine(line)).catch((err) => {
        const msg = err instanceof Error ? err.message : String(err);
        process.stderr.write(`[zeroclip-mcp] unexpected error: ${msg}\n`);
    });
});
rl.on("close", () => {
    queue.finally(() => {
        process.exit(0);
    });
});
