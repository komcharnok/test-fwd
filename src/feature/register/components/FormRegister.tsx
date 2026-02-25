"use client";

import { useForm, Controller } from "react-hook-form";
import Description from "@/common/components/templates/Description";
import { InputRhf } from "./InputRhf";
import { RadioRhf } from "./RadioRhf";
import SelectRhf from "./SelectRhf";

interface FormValues {
  firstName: string;
  lastName: string;
  gender: string;
  phone: string;
  age: string;
}

export default function FormRegister() {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    mode: "onSubmit",
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      age: "",
      gender: "a",
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("✅ form data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="flex flex-col gap-2">
        <p className="text-[16px] text-[#637381]">
          กรุณาระบุชื่อ-นามสกุล ที่ตรงกันกับบัตรประชาชน
        </p>

        {/* ชื่อจริง */}
        <InputRhf
          placeholder="ชื่อจริง"
          error={errors.firstName?.message}
          {...register("firstName", {
            required: "กรุณากรอกชื่อจริง",
          })}
        />

        {/* นามสกุล */}
        <InputRhf
          placeholder="นามสกุล"
          error={errors.lastName?.message}
          {...register("lastName", {
            required: "กรุณากรอกนามสกุล",
          })}
        />

        {/* เพศ */}
        <Controller
          name="gender"
          control={control}
          rules={{ required: "กรุณาเลือกเพศ" }}
          render={({ field, fieldState }) => (
            <RadioRhf
              label="เพศ"
              value={field.value}
              onChange={field.onChange}
              error={fieldState.error?.message}
              orientation="horizontal"
              options={[
                { value: "a", label: "เพศชาย" },
                { value: "b", label: "เพศหญิง" },
                { value: "c", label: "ไม่ระบุ" },
              ]}
            />
          )}
        />

        {/* เบอร์โทร */}
        <InputRhf
          placeholder="เบอร์โทร"
          error={errors.phone?.message}
          {...register("phone", {
            required: "กรุณากรอกเบอร์โทร",
            pattern: {
              value: /^[0-9]{9}$/,
              message: "กรุณากรอกตัวเลข 10 หลัก",
            },
          })}
        />

        <Description>ระบุตัวเลขอารบิกจำนวน 10 หลักเท่านั้น</Description>

        {/* อายุ */}
        <SelectRhf
          name="age"
          control={control}
          placeholder="ช่วงอายุ"
          options={[
            { value: "male", label: "18" },
            { value: "female", label: "19" },
            { value: "other", label: "20" },
          ]}
        />
      </div>

      <button
        type="submit"
        className="
            mt-4 h-[48px] w-full
            rounded-md
            bg-gradient-to-r from-[#fb6101] to-[#e87722]
            text-white
            transition-opacity
            active:opacity-80
          "
      >
        ถัดไป
      </button>
    </form>
  );
}
