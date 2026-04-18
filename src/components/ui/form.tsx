"use client";

import { type FormHTMLAttributes, type ReactNode, useId } from "react";
import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
  type UseFormRegister,
} from "react-hook-form";

import { Input, type InputProps } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea, type TextareaProps } from "@/components/ui/textarea";
import { cn } from "@/lib/utils/cn";

export function Form({ className, ...props }: FormHTMLAttributes<HTMLFormElement>) {
  return <form className={cn("space-y-4", className)} {...props} />;
}

type FieldShellProps = {
  label: string;
  error?: string;
  description?: string;
  required?: boolean;
  className?: string;
  children: (props: { id: string; describedBy?: string; hasError: boolean }) => ReactNode;
};

function FormFieldShell({
  label,
  error,
  description,
  required,
  className,
  children,
}: FieldShellProps) {
  const generatedId = useId();
  const id = `field-${generatedId}`;
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;
  const describedBy = [description ? descriptionId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required ? <span className="ml-1 text-red-600">*</span> : null}
      </label>
      {children({
        id,
        describedBy: describedBy || undefined,
        hasError: Boolean(error),
      })}
      {description ? (
        <p id={descriptionId} className="text-xs text-slate-500">
          {description}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type FormInputFieldProps<TFormValues extends FieldValues> = {
  name: FieldPath<TFormValues>;
  label: string;
  register: UseFormRegister<TFormValues>;
  error?: string;
  description?: string;
  required?: boolean;
  className?: string;
  inputProps?: Omit<InputProps, "id">;
};

export function FormInputField<TFormValues extends FieldValues>({
  name,
  label,
  register,
  error,
  description,
  required,
  className,
  inputProps,
}: FormInputFieldProps<TFormValues>) {
  return (
    <FormFieldShell
      label={label}
      error={error}
      description={description}
      required={required}
      className={className}
    >
      {({ id, describedBy, hasError }) => (
        <Input
          id={id}
          aria-invalid={hasError}
          aria-describedby={describedBy}
          {...register(name)}
          {...inputProps}
        />
      )}
    </FormFieldShell>
  );
}

type FormTextareaFieldProps<TFormValues extends FieldValues> = {
  name: FieldPath<TFormValues>;
  label: string;
  register: UseFormRegister<TFormValues>;
  error?: string;
  description?: string;
  required?: boolean;
  className?: string;
  textareaProps?: Omit<TextareaProps, "id">;
};

export function FormTextareaField<TFormValues extends FieldValues>({
  name,
  label,
  register,
  error,
  description,
  required,
  className,
  textareaProps,
}: FormTextareaFieldProps<TFormValues>) {
  return (
    <FormFieldShell
      label={label}
      error={error}
      description={description}
      required={required}
      className={className}
    >
      {({ id, describedBy, hasError }) => (
        <Textarea
          id={id}
          aria-invalid={hasError}
          aria-describedby={describedBy}
          {...register(name)}
          {...textareaProps}
        />
      )}
    </FormFieldShell>
  );
}

type SelectOption = {
  label: string;
  value: string;
};

type FormSelectFieldProps<TFormValues extends FieldValues> = {
  name: FieldPath<TFormValues>;
  label: string;
  control: Control<TFormValues>;
  options: ReadonlyArray<SelectOption>;
  error?: string;
  description?: string;
  required?: boolean;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
};

export function FormSelectField<TFormValues extends FieldValues>({
  name,
  label,
  control,
  options,
  error,
  description,
  required,
  className,
  placeholder = "Select an option",
  disabled,
}: FormSelectFieldProps<TFormValues>) {
  return (
    <FormFieldShell
      label={label}
      error={error}
      description={description}
      required={required}
      className={className}
    >
      {({ id, describedBy, hasError }) => (
        <Controller
          control={control}
          name={name}
          render={({ field }) => (
            <Select value={field.value ?? ""} onValueChange={field.onChange} disabled={disabled}>
              <SelectTrigger id={id} aria-invalid={hasError} aria-describedby={describedBy}>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      )}
    </FormFieldShell>
  );
}
