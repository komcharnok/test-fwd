"use client";

import { ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";

interface MainCheckboxProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  required?: boolean;
  children?: ReactNode;
  [key: string]: any;
}

const MainCheckbox = ({
  checked,
  onChange,
  required,
  children,
  ...props
}: MainCheckboxProps) => {
  return (
    <label className="flex cursor-pointer items-center gap-2 select-none">
      <Checkbox
        checked={checked}
        onCheckedChange={(value) => onChange(value === true)}
        className=" bg-white"
        {...props}
      />

      {children && (
        <span className="text-[18px] md:text-[22px] text-[#212121]">
          {children}
          {required && <span className="ml-1 text-red-500">*</span>}
        </span>
      )}
    </label>
  );
};

export default MainCheckbox;
