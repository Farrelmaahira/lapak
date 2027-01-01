"use client";

import { useState } from "react";
import Icons from "@/components/icons";
import StatusBadge from "@/components/atoms/status-badge";
import WhyButton from "@/components/molecules/why-button";
import Button from "@/components/ui/button/button";
import type { TaxBill } from "@/features/tax/types";
import formatRupiah from "@/lib/format";

interface ApprovalDemoProps {
  bill: TaxBill;
}

export default function ApprovalDemo({ bill }: ApprovalDemoProps) {
  const [isApproved, setIsApproved] = useState(false);
  const { name, period, amount, reason, steps } = bill;
  return (
    <div className="relative rounded-3xl bg-card p-6 text-card-foreground lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-y-3">
        <StatusBadge tone={isApproved ? "success" : "neutral"}>
          {isApproved ? "Kamu setujui" : "Menunggu kamu cek"}
        </StatusBadge>
        <WhyButton
          title={`Kenapa ${formatRupiah(amount)}?`}
          reason={reason}
          steps={steps}
          contentClassName="dark ring-0"
        />
      </div>
      <h3 className="mt-6 text-xl font-semibold">
        Draf {name} {period}
      </h3>
      <div className="flex items-center gap-4">
        <p className="text-4xl font-semibold tracking-tight tabular-nums lg:text-5xl">
          {formatRupiah(amount)}
        </p>
        {isApproved && (
          <Icons.check
            className="size-12 animate-in duration-300 ease-out zoom-in-50 fade-in"
            aria-hidden
          />
        )}
      </div>
      <p role="status" className="mt-4 min-h-6 text-muted-foreground">
        {isApproved
          ? "Cuma simulasi. Nggak ada yang dilaporkan."
          : "Masih draf, belum jadi laporan."}
      </p>
      <Button
        size="lg"
        variant={isApproved ? "secondary" : "default"}
        className="mt-5"
        onClick={() => setIsApproved(!isApproved)}
      >
        <span className="transition-transform duration-300 ease-out group-hover/button:-translate-y-0.5">
          {isApproved ? "Batalkan" : "Setujui"}
        </span>
      </Button>
    </div>
  );
}
