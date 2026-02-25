"use client";

import * as React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface RadioOption {
  value: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
}

interface MainRadioProps {
  label?: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function MainRadio({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  orientation = "vertical",
  className,
}: MainRadioProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {label && <Label className="text-gray-500">{label}</Label>}

      <RadioGroup
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        className={cn(
          orientation === "horizontal" ? "flex gap-4" : "flex flex-col gap-4",
        )}
      >
        {options.map((option) => {
          const id = `radio-${option.value}`;

          return (
            <div
              key={option.value}
              className={cn(
                "flex items-start gap-2",
                option.disabled && "opacity-50",
              )}
            >
              <RadioGroupItem
                id={id}
                value={option.value}
                disabled={option.disabled}
                className="
  relative
  h-5
  w-5
  rounded-full
  border-[3px]
  border-primary
  bg-white

  appearance-none
  shadow-none

  outline-none
  focus:outline-none
  focus-visible:outline-none
  focus-visible:ring-0
  focus-visible:ring-offset-0

  transition-all
  duration-150

  /* 🔥 ลบ indicator ของ Radix ทุกทาง */
  [&_[data-radix-radio-indicator]]:hidden
  [&>span]:hidden

  /* 🔥 dot กลาง */
  after:content-['']
  after:absolute
  after:top-1/2
  after:left-1/2
  after:h-1.5
  after:w-1.5
  after:-translate-x-1/2
  after:-translate-y-1/2
  after:rounded-full
  after:bg-primary
  after:scale-0
  after:transition-transform
  after:duration-150

  data-[state=checked]:after:scale-100

  disabled:cursor-not-allowed
  disabled:opacity-50
"

              ></RadioGroupItem>

              {/* 👉 กดตัวหนังสือได้ */}
              <Label
                htmlFor={id}
                className="cursor-pointer text-[18px] text-[#212121]"
              >
                {option.label}
              </Label>
            </div>
          );
        })}
      </RadioGroup>
    </div>
  );
}
