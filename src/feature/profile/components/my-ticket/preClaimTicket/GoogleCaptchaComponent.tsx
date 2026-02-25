"use client";

import { useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";

type Props = {
  onVerify?: (token: string | null) => void;
};

export default function GoogleCaptchaComponent({ onVerify }: Props) {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [isSmall, setIsSmall] = useState<boolean | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 375px)");

    const handler = () => setIsSmall(media.matches);

    handler();
    media.addEventListener("change", handler);

    return () => media.removeEventListener("change", handler);
  }, []);

  if (isSmall === null) return null;

  return (
    <ReCAPTCHA
      size={isSmall ? "compact" : "normal"}
      ref={recaptchaRef}
      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
      onChange={(token) => onVerify?.(token)}
    />
  );
}
