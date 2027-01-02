"use client";

import { type ChangeEvent, useRef } from "react";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";

interface FilePickerProps {
  label: string;
  accept: string;
  isDisabled?: boolean;
  onPick: (files: File[]) => void;
}

export default function FilePicker(props: FilePickerProps) {
  const { label, accept, isDisabled, onPick } = props;
  const input = useRef<HTMLInputElement>(null);
  const pick = (event: ChangeEvent<HTMLInputElement>) => {
    onPick([...(event.target.files ?? [])]);
    event.target.value = "";
  };
  return (
    <>
      <input
        ref={input}
        type="file"
        accept={accept}
        multiple
        hidden
        onChange={pick}
      />
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="size-11"
        aria-label={label}
        disabled={isDisabled}
        onClick={() => input.current?.click()}
      >
        <Icons.attach aria-hidden />
      </Button>
    </>
  );
}
