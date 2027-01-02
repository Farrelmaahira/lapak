import { unstable_rethrow } from "next/navigation";
import ApiError from "./api-error";

export default function handle<Context>(
  run: (request: Request, context: Context) => Promise<unknown>,
  status = 200,
) {
  return async (request: Request, context: Context) => {
    try {
      const data = await run(request, context);
      if (data instanceof Response) return data;
      if (status === 204) return new Response(null, { status });
      return Response.json({ data }, { status });
    } catch (error) {
      unstable_rethrow(error);
      if (error instanceof ApiError) {
        const { message, fields } = error;
        return Response.json(
          { error: { message, fields } },
          { status: error.status },
        );
      }
      console.error(`${request.method} ${new URL(request.url).pathname}`, error);
      return Response.json(
        { error: { message: "Server bermasalah, coba lagi" } },
        { status: 500 },
      );
    }
  };
}
