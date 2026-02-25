import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface MainInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  error?: string;
}

export const InputRhf = React.forwardRef<HTMLInputElement, MainInputProps>(
  function InputRhf(
    { label, required, error, value, className, ...props },
    ref,
  ) {
    const hasValue = value !== undefined && String(value).length > 0;
    const hasError = Boolean(error);

    return (
      <div className={cn("space-y-1", className)}>
        {label && (
          <Label>
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
          </Label>
        )}

        <Input
          ref={ref}
          {...props}
          value={value}
          className={cn(
            `
            w-full
            h-12
            rounded-none
            px-2
          
            border-0
            border-b-2
            border-t-0
            border-l-0
            border-r-0
          
            outline-none
            ring-0
            ring-offset-0
            shadow-none
          
            focus:outline-none
            focus:ring-0
            focus-visible:outline-none
            focus-visible:ring-0
            focus-visible:shadow-none
          
            transition-[border-color]
            duration-200
            ease-out
          
            focus:border-b-[#E87722]
            `,
            hasError
              ? "border-b-red-600"
              : hasValue
                ? "border-b-[#6B7280]"
                : "border-b-[#D1D5DB]",
          )}
        />

        {hasError && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  },
);
