import { useState, type FormEvent } from "react";
import { z } from "zod";

export default function useZodForm<Schema extends z.ZodType>(
  schema: Schema,
  onValid: (values: z.output<Schema>) => void,
) {
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = schema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    setErrors(result.success ? {} : z.flattenError(result.error).fieldErrors);
    if (result.success) onValid(result.data);
  };

  return { errors, onSubmit };
}
