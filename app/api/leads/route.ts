import { createLeadPostHandler, type LeadRuntimeEnv } from "@/lib/leads/handler";

const handlePost = createLeadPostHandler({
  getEnv: async () => process.env as LeadRuntimeEnv,
});

export async function POST(request: Request): Promise<Response> {
  return handlePost(request);
}
