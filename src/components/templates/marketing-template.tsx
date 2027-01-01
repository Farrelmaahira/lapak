interface MarketingTemplateProps {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}

export default function MarketingTemplate({ header, footer, children }: MarketingTemplateProps) {
  return (
    <>
      <a
        href="#isi"
        className="sr-only rounded-md bg-background px-3 py-2 text-sm font-medium ring-ring focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-50 focus:ring-2"
      >
        Lewati ke isi halaman
      </a>
      {header}
      <main id="isi" tabIndex={-1} className="outline-none">
        {children}
      </main>
      {footer}
    </>
  );
}
