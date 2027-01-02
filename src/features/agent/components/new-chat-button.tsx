"use client";

import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import useNewChat from "../hooks/use-new-chat";

export default function NewChatButton() {
  const startChat = useNewChat();
  return (
    <Button onClick={startChat}>
      <Icons.add aria-hidden /> Obrolan baru
    </Button>
  );
}
