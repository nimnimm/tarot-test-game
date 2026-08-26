import type { Metadata } from "next";
import { Suspense } from "react";
import EventLogger from "@/components/common/EventLogger";
import "./globals.css";

export const metadata: Metadata = {
  title: "타로 운세 테스트",
  description: "카드를 네장 선택해 당신의 운명을 확인해보세요",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <Suspense fallback={null}>
          <EventLogger />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
