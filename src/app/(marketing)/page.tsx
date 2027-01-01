import type { Metadata } from "next";
import MarketingTemplate from "@/components/templates/marketing-template";
import agentTasks from "@/dummy/agent-tasks";
import ClosingSection from "@/features/landing/components/closing-section";
import ControlSection from "@/features/landing/components/control-section";
import FaqSection from "@/features/landing/components/faq-section";
import FeatureSection from "@/features/landing/components/feature-section";
import HeroFlow from "@/features/landing/components/hero-flow";
import HeroSection from "@/features/landing/components/hero-section";
import LandingMotion from "@/features/landing/components/landing-motion";
import ProblemSection from "@/features/landing/components/problem-section";
import RecordSection from "@/features/landing/components/record-section";
import SiteFooter from "@/features/landing/components/site-footer";
import SiteHeader from "@/features/landing/components/site-header";
import WorkflowSection from "@/features/landing/components/workflow-section";
import faqs from "@/features/landing/data/faqs";
import getSales from "@/features/sales/server/sales.service";
import getTax from "@/features/tax/server/tax.service";

const title = "LAPAK | Catat jualan dan hitung pajak UMKM";
const description =
  "Hitung pajak usaha tanpa sakit kepala. Catat penjualan, lalu periksa draf pajak yang disusun Bendahara AI.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "LAPAK",
    url: "/",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default async function LandingPage() {
  const [sales, tax] = await Promise.all([getSales(), getTax()]);
  return (
    <MarketingTemplate header={<SiteHeader />} footer={<SiteFooter />}>
      <div className="relative">
        <HeroFlow />
        <HeroSection />
        <WorkflowSection sales={sales} tax={tax} />
      </div>
      <RecordSection />
      <ControlSection bill={tax.pbjt} />
      <FeatureSection tax={tax} tasks={agentTasks} />
      <ProblemSection />
      <FaqSection />
      <ClosingSection />
      <LandingMotion />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </MarketingTemplate>
  );
}
