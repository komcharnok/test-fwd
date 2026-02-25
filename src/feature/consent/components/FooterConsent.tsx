import LoadingComponent from "@/common/components/templates/Loading";
import MainButton from "@/common/components/ui/MainButton";
import MainCheckbox from "@/common/components/ui/MainCheckbox";
import { useDispatch } from "@/common/redux/hooks";
import { consentSlice } from "@/common/redux/slice/consent.slice";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function FooterConsent() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [isCheckConsent, setIsCheckConsent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onNext = () => {
    if (!isCheckConsent) return;
    setLoading(true);
    dispatch(consentSlice.actions.setConsent(true));

    router.replace("/portal/register");
  };

  return (
    <>
      <footer className="sticky bottom-0 flex flex-col gap-4 bg-[#F6F6F6]">
        <section className="flex flex-col gap-1">
          <h2 className="text-[#374151] text-[15px]">
            ภายในงาน FWD Music Live Fest 4 ระหว่างวันที่ 18 เมษายน 2568 – 20
            เมษายน 2568
          </h2>
          <MainCheckbox checked={isCheckConsent} onChange={setIsCheckConsent}>
            <p className="text-[#374151] text-[15px]">
              ข้าพเจ้ารับทราบและยินยอมให้บริษัท เอฟดับบลิวดี ประกันชีวิต จำกัด
              (“บริษัทฯ”) เก็บรวบรวม ใช้
              และ/หรือเปิดเผยข้อมูลส่วนบุคคลของข้าพเจ้า ตามวัตถุประสงค์ที่กำหนด
              <a
                href="https://www.fwd.co.th/th/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 text-[#e87722] underline"
              >
                อ่านนโยบายข้อมูลส่วนบุคคล
              </a>
            </p>
          </MainCheckbox>
        </section>

        <section className="mx-auto w-full">
          <MainButton
            label="ถัดไป"
            mode="primary"
            type="button"
            height="48px"
            classNames="w-full h-[48px]"
            disabled={!isCheckConsent}
            onClick={onNext}
          />
        </section>
      </footer>

      {loading && <LoadingComponent />}
    </>
  );
}
