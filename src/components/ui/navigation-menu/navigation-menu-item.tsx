import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import cn from "@/lib/cn";

interface NavigationMenuItemProps extends React.ComponentPropsWithRef<
  typeof NavigationMenuPrimitive.Item
> {}

export default function NavigationMenuItem({ className, ...props }: NavigationMenuItemProps) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}
