import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { ReduxProviders } from "@/common/redux/reduxProvider";
import { ModalProvider } from "@/common/components/templates/modal/ModalContext";

// Body / Thai
const notoThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-noto-thai",
  display: "swap",
});

// Headings / UI
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

// Code / Mono
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Next",
  description: "FWD Music Live Fest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body
        className={`
          ${notoThai.variable}
          ${geistSans.variable}
          ${geistMono.variable}
          font-sans
          antialiased                     
        `}
      >
        <ReduxProviders>
          <ModalProvider>{children}</ModalProvider>
        </ReduxProviders>
      </body>
    </html>
  );
}
