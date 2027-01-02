"use client";

import TextField from "@/components/molecules/text-field";
import limitDigits from "@/lib/limit-digits";

interface DigitsFieldProps {
  name: string;
  label: string;
  /** Jumlah angka terbanyak. Ketikan setelahnya diabaikan. */
  maxDigits: number;
  hint?: string;
  placeholder?: string;
  defaultValue?: string;
  errors?: string[];
}

export default function DigitsField({ maxDigits, ...props }: DigitsFieldProps) {
  return (
    <TextField
      {...props}
      inputMode="numeric"
      autoComplete="off"
      onChange={({ currentTarget: input }) => {
        const { text, caret } = limitDigits(input.value, maxDigits, input.selectionStart ?? undefined);
        if (text === input.value) return;
        input.value = text;
        input.setSelectionRange(caret, caret);
      }}
    />
  );
}
