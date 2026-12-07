import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

async function readWorkerEnv(): Promise<Record<string, string | undefined>> {
  try {
    const cf = await import("cloudflare:workers");
    if (cf && cf.env) {
      return cf.env as unknown as Record<string, string | undefined>;
    }
  } catch {
    // Fallback to process.env outside Cloudflare runtime
  }
  return process.env;
}

async function dispatchKeystatic(
  method: "GET" | "POST",
  request: Request
): Promise<Response> {
  const workerEnv = await readWorkerEnv();
  const { GET, POST } = makeRouteHandler({
    config,
    clientId:
      workerEnv.KEYSTATIC_GITHUB_CLIENT_ID ??
      process.env.KEYSTATIC_GITHUB_CLIENT_ID,
    clientSecret:
      workerEnv.KEYSTATIC_GITHUB_CLIENT_SECRET ??
      process.env.KEYSTATIC_GITHUB_CLIENT_SECRET,
    secret: workerEnv.KEYSTATIC_SECRET ?? process.env.KEYSTATIC_SECRET,
  });

  const handler = method === "POST" ? POST : GET;
  return handler(request);
}

export async function GET(request: Request) {
  return dispatchKeystatic("GET", request);
}

export async function POST(request: Request) {
  return dispatchKeystatic("POST", request);
}
