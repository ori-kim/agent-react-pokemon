import { useId } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { useController } from "react-hook-form";
import { Input } from "@/shared/shadcn/component/input";
import { cn } from "@/shared/shadcn/utils";

type FormTextFieldProps<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues>> = {
  className?: string;
  control: Control<TFieldValues>;
  inputClassName?: string;
  label: string;
  labelClassName?: string;
  name: TName;
  placeholder?: string;
};

export function FormTextField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  className,
  control,
  inputClassName,
  label,
  labelClassName,
  name,
  placeholder,
}: FormTextFieldProps<TFieldValues, TName>) {
  const fieldId = useId();
  const { field, fieldState } = useController({
    control,
    name,
  });
  const value =
    typeof field.value === "string" || typeof field.value === "number" ? field.value : "";

  return (
    <label className={cn("grid gap-1", className)} htmlFor={fieldId}>
      <span className={cn("font-medium text-sm", labelClassName)}>{label}</span>
      <Input
        aria-invalid={fieldState.invalid}
        className={inputClassName}
        id={fieldId}
        name={field.name}
        onBlur={field.onBlur}
        onChange={field.onChange}
        placeholder={placeholder}
        ref={field.ref}
        value={value}
      />
    </label>
  );
}
