import Link from "next/link";
import IllustratedMessage from "@/components/molecules/illustrated-message";
import Button from "@/components/ui/button/button";
import buttonVariants from "@/components/ui/button/button-variants";
import useScrollToEnd from "../hooks/use-scroll-to-end";

interface ChatErrorProps {
  message: string;
  needsLogin: boolean;
  onRetry: () => void;
}

export default function ChatError(props: ChatErrorProps) {
  const { message, needsLogin, onRetry } = props;
  useScrollToEnd();
  return (
    <div role="alert">
      {needsLogin ? (
        <IllustratedMessage
          isCompact
          illustration="sitting"
          title={message}
          description="Bendahara perlu akunmu buat baca data usahamu."
          action={
            <Link href="/login" className={buttonVariants()}>
              Masuk
            </Link>
          }
        />
      ) : (
        <IllustratedMessage
          isCompact
          illustration="clumsy"
          title="Pertanyaanmu belum terjawab"
          description={`${message}.`}
          action={<Button onClick={onRetry}>Coba lagi</Button>}
        />
      )}
    </div>
  );
}
