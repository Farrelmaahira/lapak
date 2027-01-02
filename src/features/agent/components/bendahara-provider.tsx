"use client";

import BendaharaContext from "../bendahara-context";
import useBendaharaChat from "../hooks/use-bendahara-chat";
import type { SavedChat } from "../types";

interface BendaharaProviderProps {
  chat?: SavedChat;
  children: React.ReactNode;
}

export default function BendaharaProvider({
  chat,
  children,
}: BendaharaProviderProps) {
  return (
    <BendaharaContext value={useBendaharaChat(chat)}>
      {children}
    </BendaharaContext>
  );
}
