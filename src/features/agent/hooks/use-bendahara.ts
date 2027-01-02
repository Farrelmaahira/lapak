import { use } from "react";
import BendaharaContext from "../bendahara-context";

export default function useBendahara() {
  const chat = use(BendaharaContext);
  if (!chat)
    throw new Error("useBendahara harus dipakai di dalam BendaharaProvider");
  return chat;
}
