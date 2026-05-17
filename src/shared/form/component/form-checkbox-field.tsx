import { useId } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { useController } from "react-hook-form";
import { Checkbox } from "@/shared/shadcn/component/checkbox";
import { cn } from "@/shared/shadcn/utils";

type FormCheckboxFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  className?: string;
  control: Control<TFieldValues>;
  label: string;
  name: TName;
};

export function FormCheckboxField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({ className, control, label, name }: FormCheckboxFieldProps<TFieldValues, TName>) {
  const fieldId = useId();
  const { field, fieldState } = useController({
    control,
    name,
  });

  return (
    <label
      className={cn("flex items-center gap-2 font-medium text-sm", className)}
      htmlFor={fieldId}
    >
      <Checkbox
        aria-invalid={fieldState.invalid}
        checked={Boolean(field.value)}
        id={fieldId}
        name={field.name}
        onBlur={field.onBlur}
        onCheckedChange={(checked) => field.onChange(checked === true)}
        ref={field.ref}
      />
      <span>{label}</span>
    </label>
  );
}
