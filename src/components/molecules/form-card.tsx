"use client";

import { useRouter } from "next/navigation";
import Card from "@/components/ui/card/card";
import CardContent from "@/components/ui/card/card-content";

interface FormCardProps {
  children: React.ReactNode;
}

export default function FormCard({ children }: FormCardProps) {
  const { bfcacheId } = useRouter();
  return (
    <Card key={bfcacheId}>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
