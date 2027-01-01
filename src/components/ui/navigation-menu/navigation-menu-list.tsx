import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import cn from "@/lib/cn";

interface NavigationMenuListProps extends React.ComponentPropsWithRef<
  typeof NavigationMenuPrimitive.List
> {}

export default function NavigationMenuList({ className, ...props }: NavigationMenuListProps) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("group flex flex-1 list-none items-center justify-center gap-0", className)}
      {...props}
    />
  );
}
