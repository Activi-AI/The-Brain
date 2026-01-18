import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { openDb } from "./db.js";
import { getCtx } from "./context.js";
import { createTools } from "./tools.js";

dotenv.config();

const PORT = Number(process.env.BRAIN_PORT ?? 7071);
const SQLITE_PATH = process.env.SQLITE_PATH ?? "./data/brain.sqlite";

const db = openDb(SQLITE_PATH);
const tools = createTools(db);

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

// Health Check
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "the-brain",
    time: new Date().toISOString(),
    version: "1.0.0"
  });
});

// Projects
app.get("/api/projects", (req, res) => {
  try {
    const ctx = getCtx(req);
    res.json({ projects: tools.project_list(ctx) });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/api/projects", (req, res) => {
  try {
    const ctx = getCtx(req);
    const out = tools.project_create(ctx, req.body);
    res.json(out);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Memory
app.post("/api/memory/store", (req, res) => {
  try {
    const ctx = getCtx(req);
    const out = tools.memory_store(ctx, req.body);
    res.json(out);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/api/memory/search", (req, res) => {
  try {
    const ctx = getCtx(req);
    const out = tools.memory_search(ctx, req.body);
    res.json({ results: out });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/memory/recent", (req, res) => {
  try {
    const ctx = getCtx(req);
    const limit = req.query.limit ? Number(req.query.limit) : 10;
    const out = tools.memory_recent(ctx, { limit });
    res.json({ results: out });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/memory/stats", (req, res) => {
  try {
    const ctx = getCtx(req);
    const out = tools.memory_stats(ctx);
    res.json(out);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Audit
app.post("/api/audit/log", (req, res) => {
  try {
    const ctx = getCtx(req);
    const out = tools.audit_log(ctx, req.body);
    res.json(out);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/audit", (req, res) => {
  try {
    const ctx = getCtx(req);
    const limit = req.query.limit ? Number(req.query.limit) : 50;
    const out = tools.audit_list(ctx, { limit });
    res.json({ events: out });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message ?? "Unknown error" });
});

app.listen(PORT, () => {
  console.log(`[the-brain] listening on http://127.0.0.1:${PORT}`);
  console.log(`[the-brain] sqlite: ${SQLITE_PATH}`);
});
