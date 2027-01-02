interface CashierLayoutProps {
  products: React.ReactNode;
  children: React.ReactNode;
}

/** Dagangan di kiri, keranjang di kanan. Di HP keduanya bertumpuk. */
export default function CashierLayout({ products, children }: CashierLayoutProps) {
  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        {products}
      </div>
      {/* `contents` di HP supaya kartu bayar bisa menempel di bawah layar sepanjang halaman. */}
      <div className="contents lg:sticky lg:top-20 lg:flex lg:flex-col lg:gap-6">{children}</div>
    </div>
  );
}
