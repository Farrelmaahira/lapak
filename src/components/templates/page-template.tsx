import Heading from "@/components/ui/heading/heading";
import pages, { type PageKey } from "@/config/pages";

interface PageTemplateBaseProps {
  action?: React.ReactNode;
  children: React.ReactNode;
}

type PageTemplateProps = PageTemplateBaseProps &
  ({ page: PageKey } | { title: string; description: string });

export default function PageTemplate({
  action,
  children,
  ...props
}: PageTemplateProps) {
  const { title, description } = "page" in props ? pages[props.page] : props;
  return (
    <div className="flex flex-1 flex-col px-4 pt-2 pb-6 md:px-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <Heading title={title} description={description} />
        {action}
      </div>
      <div className="flex flex-1 flex-col gap-6">{children}</div>
    </div>
  );
}
