"use client";

import { useSelector } from "@/common/redux/hooks";
import { consentSelector } from "@/common/redux/slice/consent.slice";
import ContentScroll from "../components/ContentScroll";
import FooterConsent from "../components/FooterConsent";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Body from "@/common/components/templates/Body";
import Card from "@/common/components/templates/Card";
import Header from "@/common/components/templates/Header";

export default function ConsentPage() {
  const router = useRouter();
  const consent = useSelector(consentSelector);

  useEffect(() => {
    if (consent) {
      router.replace("/portal/register");
    }
  }, [consent, router]);

  return (
    <main>
      <Card className="overflow-hidden touch-none">
        {/* Header */}
        <Header>
          <h2 className="text-[#FFFFFF] text-[22px] font-bold">
            เงื่อนไขการลงทะเบียนเข้างาน
          </h2>
        </Header>

        <Body className="flex flex-col gap-4">
          {/* content */}
          <ContentScroll />

          {/* Sticky Footer */}
          <FooterConsent />
        </Body>
      </Card>
    </main>
  );
}
