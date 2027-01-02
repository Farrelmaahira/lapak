import Icons from "@/components/icons";
import ChatNote from "./chat-note";

interface ChatToolsProps {
  tools: string[];
}

export default function ChatTools({ tools }: ChatToolsProps) {
  if (tools.length === 0) return null;
  return (
    <ul
      aria-label="Alat yang dipakai Bendahara"
      className="flex flex-col gap-1"
    >
      {tools.map((tool) => (
        <li key={tool}>
          <ChatNote icon={<Icons.robot aria-hidden />}>{tool}</ChatNote>
        </li>
      ))}
    </ul>
  );
}
