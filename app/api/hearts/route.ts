import { promises as fs } from "node:fs";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const REDIS_KEY = "portfolio:hearts";
const LOCAL_FILE = path.join(process.cwd(), ".hearts.json");

declare global {
  // Persisted across hot reloads in dev when no Redis is configured
  var __portfolioHearts: number | undefined;
}

function redisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function redisCommand<T = unknown>(
  cfg: { url: string; token: string },
  parts: (string | number)[],
): Promise<T> {
  const res = await fetch(`${cfg.url}/${parts.map((p) => encodeURIComponent(String(p))).join("/")}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis error ${res.status}`);
  const data = (await res.json()) as { result: T };
  return data.result;
}

async function readLocalCount(): Promise<number> {
  if (typeof globalThis.__portfolioHearts === "number") {
    return globalThis.__portfolioHearts;
  }
  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    const parsed = JSON.parse(raw) as { count?: unknown };
    const count = typeof parsed.count === "number" && parsed.count >= 0 ? Math.floor(parsed.count) : 0;
    globalThis.__portfolioHearts = count;
    return count;
  } catch {
    globalThis.__portfolioHearts = 0;
    return 0;
  }
}

async function writeLocalCount(count: number): Promise<void> {
  globalThis.__portfolioHearts = count;
  try {
    await fs.writeFile(LOCAL_FILE, JSON.stringify({ count }), "utf8");
  } catch {
    // Read-only filesystem in some serverless environments; in-memory value still updates
  }
}

export async function GET() {
  const cfg = redisConfig();
  if (cfg) {
    try {
      const raw = await redisCommand<string | number | null>(cfg, ["GET", REDIS_KEY]);
      const count = raw ? Math.max(0, Number.parseInt(String(raw), 10) || 0) : 0;
      return Response.json({ count, persisted: "redis" });
    } catch (err) {
      console.error("hearts GET failed:", err);
    }
  }

  const count = await readLocalCount();
  return Response.json({ count, persisted: "local" });
}

export async function POST(req: Request) {
  let delta = 1;
  try {
    const body = (await req.json()) as { delta?: unknown };
    if (typeof body.delta === "number" && Number.isFinite(body.delta)) {
      delta = Math.min(50, Math.max(1, Math.floor(body.delta)));
    }
  } catch {
    delta = 1;
  }

  const cfg = redisConfig();
  if (cfg) {
    try {
      const count = await redisCommand<number>(cfg, ["INCRBY", REDIS_KEY, delta]);
      return Response.json({ count, persisted: "redis" });
    } catch (err) {
      console.error("hearts POST failed:", err);
    }
  }

  const current = await readLocalCount();
  const count = current + delta;
  await writeLocalCount(count);
  return Response.json({ count, persisted: "local" });
}
