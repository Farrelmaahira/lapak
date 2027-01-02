"use client";

import SectionCard from "@/components/molecules/section-card";
import type { Product } from "@/features/products/schema";
import useCashier from "../hooks/use-cashier";
import CartLine from "./cart-line";
import CashierLayout from "./cashier-layout";
import CashierPayment from "./cashier-payment";
import CashierProduct from "./cashier-product";

interface CashierProps {
  products: Product[];
}

export default function Cashier({ products }: CashierProps) {
  const { quantities, lines, total, errors, isPending, changeQty, onSubmit } = useCashier(products);
  return (
    <form onSubmit={onSubmit} noValidate>
      <CashierLayout
        products={products.map((product) => (
          <CashierProduct
            key={product.id}
            name={product.name}
            price={product.price}
            qty={quantities[product.id] ?? 0}
            isDisabled={isPending}
            onAdd={() => changeQty(product.id, 1)}
          />
        ))}
      >
        <SectionCard title="Keranjang">
          {lines.length === 0 && (
            <p className="text-muted-foreground">Masih kosong. Ketuk dagangan buat nambahin.</p>
          )}
          <ul className="flex flex-col gap-4">
            {lines.map((line) => (
              <CartLine
                key={line.id}
                {...line}
                isDisabled={isPending}
                onChange={(change) => changeQty(line.id, change)}
              />
            ))}
          </ul>
        </SectionCard>
        {lines.length > 0 && (
          <CashierPayment total={total} errors={errors.method} isPending={isPending} />
        )}
      </CashierLayout>
    </form>
  );
}
