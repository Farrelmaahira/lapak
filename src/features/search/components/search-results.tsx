import Icons from "@/components/icons";
import IllustratedMessage from "@/components/molecules/illustrated-message";
import CommandEmpty from "@/components/ui/command/command-empty";
import CommandGroup from "@/components/ui/command/command-group";
import CommandItem from "@/components/ui/command/command-item";
import CommandList from "@/components/ui/command/command-list";
import pages from "@/config/pages";
import type { Product } from "@/features/products/schema";
import formatRupiah from "@/lib/format";

export interface SearchResultsProps {
  products: Pick<Product, "id" | "name" | "price">[];
  onVisit: (href: string) => void;
}

export default function SearchResults({ products, onVisit }: SearchResultsProps) {
  return (
    <div
      className="absolute inset-x-0 top-full mt-2 rounded-3xl bg-popover p-2 bevel ring-1 ring-border lg:left-auto lg:w-80"
      onMouseDown={(event) => event.preventDefault()}
    >
      <CommandList className="has-data-[slot=empty]:max-h-96">
        <CommandEmpty className="py-0">
          <IllustratedMessage
            illustration="float"
            title="Tidak ketemu"
            description="Coba kata lain."
          />
        </CommandEmpty>
        <CommandGroup heading="Halaman">
          {Object.values(pages).map(({ href, menu, title, description, icon }) => {
            const PageIcon = Icons[icon];
            return (
              <CommandItem
                key={href}
                value={menu}
                keywords={[title, description]}
                onSelect={() => onVisit(href)}
              >
                <PageIcon />
                {menu}
              </CommandItem>
            );
          })}
        </CommandGroup>
        <CommandGroup heading="Dagangan">
          {products.map(({ id, name, price }) => (
            <CommandItem
              key={id}
              value={`${name} ${id}`}
              onSelect={() => onVisit(`/products/${id}/edit`)}
            >
              <Icons.product />
              <span className="flex-1 truncate">{name}</span>
              <span className="text-muted-foreground tabular-nums">{formatRupiah(price)}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </div>
  );
}
