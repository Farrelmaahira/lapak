"use client";

import TextField from "@/components/molecules/text-field";
import formatTypedAmount from "@/lib/format-typed-amount";

interface AmountFieldProps {
  name: string;
  label: string;
  defaultValue?: number;
  errors?: string[];
}

export default function AmountField({ defaultValue, ...props }: AmountFieldProps) {
  return (
    <TextField
      {...props}
      inputMode="numeric"
      autoComplete="off"
      defaultValue={defaultValue === undefined ? "" : formatTypedAmount(String(defaultValue)).text}
      onChange={({ currentTarget: input }) => {
        const { text, caret } = formatTypedAmount(input.value, input.selectionStart ?? undefined);
        input.value = text;
        input.setSelectionRange(caret, caret);
      }}
    />
  );
}
