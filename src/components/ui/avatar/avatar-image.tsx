"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import cn from "@/lib/cn";

interface AvatarImageProps extends AvatarPrimitive.Image.Props {}

export default function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full rounded-full object-cover", className)}
      {...props}
    />
  );
}
