"use client";

import { useForm, Controller } from "react-hook-form";
import Description from "@/common/components/templates/Description";
import { InputRhf } from "./InputRhf";
import { RadioRhf } from "./RadioRhf";
import SelectRhf from "./SelectRhf";
import { useState } from "react";
import LoadingComponent from "@/common/components/templates/Loading";
import { upsertUserProfile } from "@/common/service/profile.service";
import { useRouter } from "next/navigation";

interface FormValues {
  firstName: string;
  lastName: string;
  gender: string;
  phone: string;
  age: string;
}

type Props = {
  lineUid: string;
};

export default function FormRegister({ lineUid }: Props) {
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

  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: FormValues) => {
    try {
      setLoading(true);

      const payload = {
        line_uid: lineUid,
        first_name: data.firstName,
        last_name: data.lastName,
        phone_number: data.phone,
        age_range: data.age,
        gender: data.gender,
        consent: true,
        register_type: "PRE_REGISTER",
      };

      const { error, status } = await upsertUserProfile(payload);

      if (error) {
        console.error("❌ save error:", error);
        return;
      }

      if (status === 201) {
        router.replace("/portal/profile");
        return;
      }
    } catch (err) {
      console.error("🔥 unexpected error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="flex flex-col gap-4">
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
                  { value: "male", label: "เพศชาย" },
                  { value: "female", label: "เพศหญิง" },
                  { value: "orther", label: "ไม่ระบุ" },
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
                value: /^[0-9]{10}$/,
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
              { value: "under_18", label: "ต่ำกว่า 18" },
              { value: "18_24", label: "18 - 24" },
              { value: "25_34", label: "25 - 34" },
            ]}
          />
        </div>

        <button
          disabled={loading}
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

      {/* loading  */}
      {loading && <LoadingComponent />}
    </>
  );
}
