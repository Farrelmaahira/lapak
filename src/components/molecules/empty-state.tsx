import Card from "@/components/ui/card/card";
import IllustratedMessage, { type IllustratedMessageProps } from "./illustrated-message";

export default function EmptyState(props: IllustratedMessageProps) {
  return (
    <Card>
      <IllustratedMessage {...props} />
    </Card>
  );
}
