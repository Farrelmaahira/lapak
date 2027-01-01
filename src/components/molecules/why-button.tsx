"use client";

import Icons from "@/components/icons";
import DetailList, {
  type DetailItem,
} from "@/components/molecules/detail-list";
import Button from "@/components/ui/button/button";
import Popover from "@/components/ui/popover/popover";
import PopoverContent from "@/components/ui/popover/popover-content";
import PopoverDescription from "@/components/ui/popover/popover-description";
import PopoverHeader from "@/components/ui/popover/popover-header";
import PopoverTitle from "@/components/ui/popover/popover-title";
import PopoverTrigger from "@/components/ui/popover/popover-trigger";

interface WhyButtonProps {
  title: string;
  reason: string;
  steps?: DetailItem[];
}

export default function WhyButton({ title, reason, steps }: WhyButtonProps) {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" size="sm" />}>
        <Icons.help aria-hidden /> Kenapa?
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          <PopoverDescription>{reason}</PopoverDescription>
        </PopoverHeader>
        {steps && <DetailList items={steps} />}
      </PopoverContent>
    </Popover>
  );
}
