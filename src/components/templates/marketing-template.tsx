import SkipLink from "@/components/molecules/skip-link";

interface MarketingTemplateProps {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}

export default function MarketingTemplate({
  header,
  footer,
  children,
}: MarketingTemplateProps) {
  return (
    <>
      <SkipLink targetId="isi" />
      {header}
      <main id="isi" tabIndex={-1} className="outline-none">
        {children}
      </main>
      {footer}
    </>
  );
}
