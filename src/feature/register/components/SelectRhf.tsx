import { Label } from "@/components/ui/label";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Controller,
  Control,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";

interface SelectOption {
  key?: string;
  value: string;
  label: string;
  disabled?: boolean;
  isCustom?: boolean; // Flag to identify custom options
  is_packaging_required?: boolean;
}

export interface DescriptionProps {
  icon?: React.ReactNode;
  description: string;
}

type Props<T extends FieldValues> = {
  label?: string;
  required?: boolean;
  description?: DescriptionProps[];
  options: any[];
  value?: string;
  onChange?: (value: string) => void;
  onSelect?: (options: SelectOption) => void;
  name: Path<T>;
  control: Control<T>;
  rules?: RegisterOptions<T>;
  defaultValue?: any;
  placeholder?: string;
  className?: string;
  width?: string;
  disabled?: boolean;
};

const SelectRhf = <T extends FieldValues>({
  description,
  label,
  options = [],
  value,
  onChange,
  onSelect,
  name,
  control,
  rules,
  defaultValue,
  placeholder = "โปรดระบุ",
  className,
  width,
  disabled = false,
}: Props<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={className}>
      {label && (
        <Label>
          {label}
          {rules?.required && <span className="text-red-500">*</span>}
        </Label>
      )}
      <Controller
        name={name}
        control={control}
        rules={rules}
        defaultValue={defaultValue}
        render={({ field, fieldState }) => {
          const selectedOption = options.find(
            (option) => option.value === (field.value ?? value),
          );

          return (
            <>
              <div className="relative " style={{ width: width }}>
                {/* Select Button */}
                <button
                  ref={buttonRef}
                  type="button"
                  onClick={() => {
                    if (!disabled) setIsOpen(!isOpen);
                  }}
                  disabled={disabled}
                  className={`
    w-full h-12 px-2
    flex items-center justify-between
    border-b-[#D1D5DB]
    border-0 border-b-2
    outline-none shadow-none
    transition-[border-color] duration-200
    focus:border-b-[#E87722]

    ${disabled ? "bg-black/5 cursor-not-allowed" : "cursor-pointer"}
    ${
      !selectedOption
        ? "text-gray-400 text-md font-normal"
        : "text-neutral-800 text-md font-normal"
    }
  `}
                >
                  <p className="truncate text-left">
                    {selectedOption ? selectedOption.label : placeholder}
                  </p>

                  <Image
                    src="/icons/dropdown.svg"
                    alt="dropdown icon"
                    width={20}
                    height={20}
                    className="w-5 h-5 shrink-0"
                  />
                </button>

                {/* Dropdown Menu - ไม่ใช้ Portal */}
                {isOpen && !disabled && (
                  <div
                    ref={dropdownRef}
                    className="
    absolute z-50
    bottom-full mb-1
    bg-white border border-gray-300
    rounded-md shadow-lg
    shadow-black/10
    max-h-60 overflow-y-auto
    w-full
  "
                  >
                    {options.map((option, index) => (
                      <div
                        key={index}
                        onClick={() => {
                          field.onChange(option.value);
                          onChange?.(option.value);
                          onSelect?.(option);
                          setIsOpen(false);
                        }}
                        className={`px-3 py-2 cursor-pointer text-neutral-800 text-md font-normal hover:bg-gray-100 ${
                          (field.value ?? value) === option.value
                            ? "bg-gray-100 text-neutral-800 hover:bg-gray-100"
                            : ""
                        }`}
                      >
                        {option.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {fieldState.error && (
                <span className="text-red-500 text-sm">
                  {fieldState.error.message}
                </span>
              )}
            </>
          );
        }}
      />
      {description?.map((item, index) => (
        <div
          key={index}
          className="flex gap-2 items-center text-gray-400 text-xl font-normal"
        >
          <div className="py-2">{item?.icon}</div>
          <span>{item?.description}</span>
        </div>
      ))}
    </div>
  );
};

export default SelectRhf;
