import * as React from "react";
import Button from "@/components/ui/button/button";

export interface LoadingButtonProps extends Omit<React.ComponentProps<typeof Button>, "className"> {
  loading?: boolean;
  loadingLabel?: string;
  className?: string;
}
