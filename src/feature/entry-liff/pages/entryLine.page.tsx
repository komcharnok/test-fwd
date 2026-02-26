"use client";

import { useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import liff from "@line/liff";
import LoadingComponent from "@/common/components/templates/Loading";
import SplashScreen from "@/common/components/templates/SplashScreen";
import { getUserProfileWithTicket } from "@/common/service/profile.service";

export function EntryLinePage() {
  const router = useRouter();
  const initializedRef = useRef(false);

  // ⭐ LINE ONLY
  const initLine = useCallback(async (): Promise<string | null> => {
    try {
      const liffId = process.env.NEXT_PUBLIC_LINE_LIFF_ID!;

      await liff.init({ liffId });

      // ⭐ ถ้ายังไม่ login → redirect (browser จะ reload เอง)
      if (!liff.isLoggedIn()) {
        liff.login();
        return null;
      }

      const profile = await liff.getProfile();

      // ⭐ safeguard (rare case)
      if (!profile?.userId) {
        liff.login();
        return null;
      }

      return profile.userId;
    } catch (err) {
      console.error(err);
      return null;
    }
  }, []);

  // ⭐ API ONLY
  const checkUser = useCallback(
    async (line_uid: string) => {
      try {
        const { data } = await getUserProfileWithTicket(line_uid);

        if (data?.first_name) {
          router.replace("/portal/profile");
        } else {
          router.replace("/portal/consent");
        }
      } catch (error) {
        console.error("API error:", error);
        router.replace("/portal/consent");
      }
    },
    [router],
  );

  // ⭐ MAIN FLOW
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const run = async () => {
      const line_uid = await initLine();

      if (!line_uid) return;

      // ⭐ SET SESSION COOKIE (simple way)
      document.cookie = `lineUid=${line_uid}; path=/; SameSite=Lax`;

      await checkUser(line_uid);
    };

    run();
  }, [initLine, checkUser]);

  return (
    <>
      <LoadingComponent />
      <SplashScreen />
    </>
  );
}
