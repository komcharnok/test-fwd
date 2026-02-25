import { consentData } from "@/common/constant/consent-data";

export default function ContentScroll() {
  return (
    <section className="text-[#637381]">
      {/* 👇 scroll เฉพาะตรงนี้ */}
      <div className="max-h-[40vh] sm:max-h-[40vh] overflow-y-auto bg-gray-200 p-4 rounded-xl">
        <h2 className="mb-2 text-[#4B5563] text-[15px] font-bold">
          เงื่อนไขการลงทะเบียนเข้างาน
        </h2>
        <ul className="flex flex-col gap-2">
          {consentData.map((rule, index) => (
            <li key={index} className="text-[15px] text-[#637381]">
              {index + 1}. {rule}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
