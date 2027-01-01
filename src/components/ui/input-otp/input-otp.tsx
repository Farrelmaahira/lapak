"use client";

import * as React from "react";
import { OTPInput } from "input-otp";
import cn from "@/lib/cn";

type InputOTPProps = React.ComponentProps<typeof OTPInput> & { containerClassName?: string };

export default function InputOTP({ className, containerClassName, ...props }: InputOTPProps) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName,
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  );
}
