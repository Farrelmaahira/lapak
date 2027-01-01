import type { FormEvent } from "react";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import Input from "@/components/ui/input/input";

interface ChatInputProps {
  onSend: (text: string) => void;
}

export default function ChatInput({ onSend }: ChatInputProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get("question")).trim();
    if (!text) return;
    onSend(text);
    event.currentTarget.reset();
  };
  return (
    <form onSubmit={submit} className="flex gap-2">
      <Input
        name="question"
        aria-label="Pertanyaan"
        placeholder="Tulis pertanyaanmu"
        autoComplete="off"
      />
      <Button type="submit" size="icon" className="size-11" aria-label="Kirim">
        <Icons.send />
      </Button>
    </form>
  );
}
