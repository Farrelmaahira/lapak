import { APICallError, wrapLanguageModel } from "ai";

type Model = ReturnType<typeof wrapLanguageModel>;

const MAX_WAIT_MS = 15_000;
const LIMIT_REST_MS = 60_000;
const TROUBLE_REST_MS = 300_000;
const SILENT_REST_MS = 1_800_000;

export default function withBackup([model, ...backups]: Model[]): Model {
  if (backups.length === 0) return model;
  const backup = withBackup(backups);
  let restUntil = 0;
  return wrapLanguageModel({
    model,
    middleware: {
      specificationVersion: "v4",
      wrapGenerate: async ({ params }) => {
        if (Date.now() < restUntil) return backup.doGenerate(params);
        const limit = AbortSignal.timeout(MAX_WAIT_MS);
        const { abortSignal } = params;
        try {
          return await model.doGenerate({
            ...params,
            abortSignal: abortSignal
              ? AbortSignal.any([abortSignal, limit])
              : limit,
          });
        } catch (error) {
          if (abortSignal?.aborted) throw error;
          const status = APICallError.isInstance(error)
            ? error.statusCode
            : undefined;
          const rest = status === 429 ? LIMIT_REST_MS : TROUBLE_REST_MS;
          restUntil = Date.now() + (limit.aborted ? SILENT_REST_MS : rest);
          console.warn(
            `${model.modelId} gagal, pindah ke ${backup.modelId}:`,
            status ?? error,
          );
          return backup.doGenerate(params);
        }
      },
    },
  });
}
