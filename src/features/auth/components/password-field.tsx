"use client";

import { useState } from "react";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import Field from "@/components/ui/field/field";
import FieldError from "@/components/ui/field/field-error";
import FieldLabel from "@/components/ui/field/field-label";
import Input from "@/components/ui/input/input";

interface PasswordFieldProps {
  name?: string;
  label?: string;
  autoComplete: "current-password" | "new-password";
  placeholder?: string;
  errors?: string[];
}

export default function PasswordField(props: PasswordFieldProps) {
  const { name = "password", label = "Password", errors, ...inputProps } = props;
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? Icons.hide : Icons.show;
  return (
    <Field data-invalid={!!errors}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={isVisible ? "text" : "password"}
          aria-invalid={!!errors}
          aria-describedby={errors ? `${name}-message` : undefined}
          className="pr-14"
          {...inputProps}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={isVisible ? `Sembunyikan ${label}` : `Tampilkan ${label}`}
          onClick={() => setIsVisible(!isVisible)}
          className="absolute inset-y-0 right-2 my-auto"
        >
          <Icon aria-hidden className="size-5" />
        </Button>
      </div>
      {errors && <FieldError id={`${name}-message`}>{errors[0]}</FieldError>}
    </Field>
  );
}
