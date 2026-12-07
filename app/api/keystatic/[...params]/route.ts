import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

function dispatchKeystatic(
  method: "GET" | "POST",
  request: Request
): Promise<Response> | Response {
  const { GET, POST } = makeRouteHandler({
    config,
    clientId: process.env.KEYSTATIC_GITHUB_CLIENT_ID,
    clientSecret: process.env.KEYSTATIC_GITHUB_CLIENT_SECRET,
    secret: process.env.KEYSTATIC_SECRET,
  });

  const handler = method === "POST" ? POST : GET;
  return handler(request);
}

export function GET(request: Request) {
  return dispatchKeystatic("GET", request);
}

export function POST(request: Request) {
  return dispatchKeystatic("POST", request);
}
