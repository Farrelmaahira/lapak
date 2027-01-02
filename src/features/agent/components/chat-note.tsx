interface ChatNoteProps {
  icon: React.ReactNode;
  children: React.ReactNode;
}

export default function ChatNote({ icon, children }: ChatNoteProps) {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0">
      {icon}
      {children}
    </p>
  );
}
