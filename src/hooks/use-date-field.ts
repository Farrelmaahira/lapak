import { useState } from "react";

const iso = new Intl.DateTimeFormat("sv-SE");

export default function useDateField(defaultValue = "") {
  const [value, setValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);

  const pick = (date: Date) => {
    setValue(iso.format(date));
    setIsOpen(false);
  };

  return { value, isOpen, setIsOpen, pick };
}
