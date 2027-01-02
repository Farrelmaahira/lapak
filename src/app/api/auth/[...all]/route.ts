import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";
import ApiError from "@/lib/api/api-error";
import readBody from "@/lib/api/read-body";

const handlers = toNextJsHandler(auth);

export const GET = handlers.GET;

export async function POST(request: Request) {
  try {
    const body = await readBody(request);
    return await handlers.POST(
      new Request(request.url, {
        method: "POST",
        headers: request.headers,
        body,
      }),
    );
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return Response.json({ message: error.message }, { status: error.status });
  }
}
