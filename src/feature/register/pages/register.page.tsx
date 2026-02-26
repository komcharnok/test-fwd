"use client";

import FormRegister from "../components/FormRegister";
import Body from "@/common/components/templates/Body";
import LogoFWD from "@/common/components/templates/LogoFWD";
import Card from "@/common/components/templates/Card";
import Header from "@/common/components/templates/Header";

type Props = {
  lineUid: string;
};

export default function Register({ lineUid }: Props) {
  return (
    <main>
      <Card>
        {/* banner */}
        <Header className="flex flex-col gap-2 py-4 justify-center items-center">
          <LogoFWD />
          <h2 className="text-[#FFFFFF] text-[22px] font-bold">แบบลงทะเบียน</h2>
        </Header>

        {/* content */}
        <Body>
          <FormRegister lineUid={lineUid}/>
        </Body>
      </Card>
    </main>
  );
}
