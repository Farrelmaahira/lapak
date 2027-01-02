import { cva } from "class-variance-authority";

const optionVariants = cva(
  "relative flex w-full cursor-default items-center gap-1.5 rounded-full py-2 pr-9 pl-3.5 text-[0.9375rem] outline-hidden select-none not-data-selected:data-highlighted:bg-accent data-selected:bevel data-selected:bg-foreground data-selected:font-medium data-selected:text-background data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
);

export default optionVariants;
