import type { FileUIPart } from "ai";
import Image from "next/image";
import Icons from "@/components/icons";
import Attachment from "@/components/ui/attachment/attachment";
import AttachmentAction from "@/components/ui/attachment/attachment-action";
import AttachmentActions from "@/components/ui/attachment/attachment-actions";
import AttachmentContent from "@/components/ui/attachment/attachment-content";
import AttachmentDescription from "@/components/ui/attachment/attachment-description";
import AttachmentMedia from "@/components/ui/attachment/attachment-media";
import AttachmentTitle from "@/components/ui/attachment/attachment-title";

interface ChatAttachmentProps {
  file: FileUIPart;
  onRemove?: () => void;
}

export default function ChatAttachment(props: ChatAttachmentProps) {
  const { file, onRemove } = props;
  const isPhoto = file.mediaType.startsWith("image/");
  const name = file.filename ?? "Lampiran";
  return (
    <Attachment className="max-w-60 flex-nowrap">
      <AttachmentMedia variant={isPhoto ? "image" : "icon"}>
        {isPhoto ? (
          <Image src={file.url} alt="" width={80} height={80} unoptimized />
        ) : (
          <Icons.document aria-hidden />
        )}
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{name}</AttachmentTitle>
        <AttachmentDescription>
          {isPhoto ? "Foto" : "PDF"}
        </AttachmentDescription>
      </AttachmentContent>
      {onRemove && (
        <AttachmentActions className="pr-2">
          <AttachmentAction aria-label={`Hapus ${name}`} onClick={onRemove}>
            <Icons.close aria-hidden />
          </AttachmentAction>
        </AttachmentActions>
      )}
    </Attachment>
  );
}
