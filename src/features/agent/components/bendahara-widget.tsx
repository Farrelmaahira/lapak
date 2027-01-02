"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import FloatingPanel from "@/components/molecules/floating-panel";
import findPage from "@/config/find-page";
import pages from "@/config/pages";
import useDismissed from "@/hooks/use-dismissed";
import { DEFAULT_SUGGESTIONS, PAGE_SUGGESTIONS } from "../suggestions";
import BendaharaActions from "./bendahara-actions";
import BendaharaProvider from "./bendahara-provider";
import ChatThread from "./chat-thread";

interface BendaharaWidgetProps {
  signedInAt: string;
}

export default function BendaharaWidget({ signedInAt }: BendaharaWidgetProps) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const { isDismissed, dismiss } = useDismissed("bendahara", signedInAt);
  if (isDismissed || findPage(pathname) === pages.ask) return null;
  return (
    <BendaharaProvider>
      <FloatingPanel
        character={
          <Image
            src="/bendahara.webp"
            width={279}
            height={574}
            sizes="5rem"
            alt=""
          />
        }
        label="Tanya Bendahara"
        title="Bendahara"
        actions={<BendaharaActions />}
        onDismiss={dismiss}
        isOpen={openPath === pathname}
        onOpenChange={(isOpen) => setOpenPath(isOpen ? pathname : null)}
      >
        <ChatThread
          suggestions={PAGE_SUGGESTIONS[pathname] ?? DEFAULT_SUGGESTIONS}
        />
      </FloatingPanel>
    </BendaharaProvider>
  );
}
