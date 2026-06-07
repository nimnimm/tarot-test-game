"use client";

import { AD_BANNERS } from "@/lib/constants";
import SupportHeader from "./SupportHeader";
import CategoryBar from "./CategoryBar";
import AdBanner from "./AdBanner";
import SupportFooter from "./SupportFooter";

type SupportLayoutProps = {
  activeTab: "chat" | "counselors";
  children: React.ReactNode;
};

export default function SupportLayout({ activeTab, children }: SupportLayoutProps) {
  const sidebarAd = AD_BANNERS.find((a) => a.variant === "sidebar")!;
  const bottomAd = AD_BANNERS.find((a) => a.variant === "bottom")!;

  return (
    <div className="flex min-h-screen flex-col bg-[#c0c0c0]">
      <SupportHeader />
      <CategoryBar activeTab={activeTab} />

      <div className="flex flex-1">
        <main className="flex flex-1 flex-col p-3">
          <div className="retro-panel flex-1 p-3">{children}</div>
          <div className="mt-2 lg:hidden">
            <AdBanner adId={sidebarAd.id} label={sidebarAd.label} variant="sidebar" />
          </div>
          <div className="mt-2">
            <AdBanner adId={bottomAd.id} label={bottomAd.label} variant="bottom" />
          </div>
        </main>

        <aside className="hidden shrink-0 p-2 lg:block">
          <AdBanner adId={sidebarAd.id} label={sidebarAd.label} variant="sidebar" />
        </aside>
      </div>

      <SupportFooter />
    </div>
  );
}
