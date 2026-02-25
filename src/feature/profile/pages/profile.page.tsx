"use client";

import Body from "@/common/components/templates/Body";
import Card from "@/common/components/templates/Card";
import Header from "@/common/components/templates/Header";
import LogoFWD from "@/common/components/templates/LogoFWD";
import liff from "@line/liff";
import { useEffect, useState } from "react";
import { UserInfo } from "../components/profile/UserInfo";
import { supabaseClient } from "@/common/integrations/supabase/supabase.client";
import { getUserProfileWithTicket } from "@/common/service/profile.service";
import { SystemConfig } from "@/common/types/common.type";
import TicketList from "../components/my-ticket/listTicket/TicketList";
import { UserData } from "../sections/types/profile.type";

interface ProfilePageProps {
  initialData: UserData;
  lineUid: string;
  systemConfig: SystemConfig;
}

export default function ProfilePage({
  initialData,
  lineUid,
  systemConfig,
}: ProfilePageProps) {
  const [dataProfile, setDataProfile] = useState<UserData>(initialData);
  const [systemConfigState] = useState<SystemConfig>(systemConfig);

  useEffect(() => {
    const initLine = async () => {
      const liffId = process.env.NEXT_PUBLIC_LINE_LIFF_ID!;

      await liff.init({ liffId });

      if (!liff.isLoggedIn()) {
        liff.login({
          redirectUri: window.location.href,
        });
        return;
      }

      // ⭐ ไม่ต้อง decode แล้ว
      const idToken = liff.getIDToken();

      if (!idToken) return;

      await fetch("/api/auth/session", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });
    };

    initLine();
  }, []);

  useEffect(() => {
    if (!initialData?.id) return;

    const channel = supabaseClient
      .channel("system-config-realtime")
      .on(
        "postgres_changes",
        {
          event: "*", // INSERT | UPDATE | DELETE
          schema: "public",
          table: "system_config", // ⭐ เปลี่ยน table ตรงนี้
        },
        async (payload) => {
          console.log("Realtime update:", payload);

          // ⭐ ยิง service ที่ต้องการ
          const res = await getUserProfileWithTicket(lineUid);

          if (res?.data) {
            const userData: UserData = {
              id: res.data.id,
              first_name: res.data.first_name,
              last_name: res.data.last_name,
              phone_number: res.data.phone_number,
              ticket: res.data.ticket ?? [],
            };

            setDataProfile(userData);
          }
        },
      )
      .subscribe();

    return () => {
      supabaseClient.removeChannel(channel);
    };
  }, [initialData?.id, lineUid]);

  if (!initialData) return null;

  return (
    <main>
      <Card>
        {/* banner */}
        <Header className="flex flex-col gap-2 py-4 justify-center items-center">
          <LogoFWD>
            <h2 className="text-[#FFFFFF] text-[24px] md:text-[28px] font-bold leading-tight">
              FWD Music Live Fest 5
            </h2>
          </LogoFWD>
        </Header>

        <a
          href="https://www.fwd.co.th/th/article/insurance-and-services/musiclivefest4/?utm_source=others&utm_medium=organic&utm_campaign=mlf4&utm_content=register_system"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto underline text-white text-center mb-2"
        >
          ดูข้อมูลเพิ่มเติม
        </a>

        {/* profile with ticket */}
        <Body>
          <div className="flex flex-col gap-4 p-4">
            {/* userInfo  */}
            <section>
              <UserInfo data={dataProfile} />
            </section>

            {/* ticketList  */}
            <section>
              <TicketList
                data={dataProfile ?? null}
                systemConfig={systemConfigState}
              />
            </section>
          </div>
        </Body>
      </Card>
    </main>
  );
}
