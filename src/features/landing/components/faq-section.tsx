import Accordion from "@/components/ui/accordion/accordion";
import AccordionContent from "@/components/ui/accordion/accordion-content";
import AccordionItem from "@/components/ui/accordion/accordion-item";
import AccordionTrigger from "@/components/ui/accordion/accordion-trigger";
import faqs from "../data/faqs";
import SectionHeading from "./section-heading";

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-judul"
      className="page-gutter grid scroll-mt-12 gap-10 pt-8 pb-24 lg:grid-cols-12 lg:gap-6 lg:pb-36"
    >
      <SectionHeading
        id="faq-judul"
        title="Ada pertanyaan?"
        className="lg:col-span-5"
      />
      <Accordion defaultValue={[0]} className="gap-3 lg:col-span-7">
        {faqs.map(({ question, answer }, index) => (
          <AccordionItem
            key={question}
            value={index}
            className="rounded-3xl bg-card px-6 not-last:border-b-0 lg:px-8"
          >
            <AccordionTrigger className="items-center gap-6 py-6 text-2xl font-semibold tracking-tight hover:no-underline **:data-[slot=accordion-trigger-icon]:size-7 **:data-[slot=accordion-trigger-icon]:text-foreground">
              <span className="transition-transform duration-300 ease-out group-hover/accordion-trigger:translate-x-2">
                {question}
              </span>
            </AccordionTrigger>
            <AccordionContent className="max-w-[62ch] pb-8 text-lg text-pretty text-muted-foreground">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
