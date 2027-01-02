import { createContext } from "react";
import type useBendaharaChat from "./hooks/use-bendahara-chat";

const BendaharaContext = createContext<ReturnType<
  typeof useBendaharaChat
> | null>(null);

export default BendaharaContext;
