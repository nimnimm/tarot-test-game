"use client";

import {
  CHAT_ADS,
  COUNSELOR_ADS,
  MAIL_ADS,
} from "@/lib/constants";
import SupportHeader from "./SupportHeader";
import CategoryBar from "./CategoryBar";
import AdBanner from "./AdBanner";
import SupportFooter from "./SupportFooter";

export type SupportCategory = "chat" | "counselors" | "mail";
export type MailAdView = "inbox" | "mail1" | "mail2";

type SupportLayoutProps = {
  category: SupportCategory;
  mailView?: MailAdView;
  children: React.ReactNode;
};

function CounselorAds() {
  return (
    <div className="mt-2 flex flex-row gap-2">
      {COUNSELOR_ADS.bottom.map((ad) => (
        <AdBanner
          key={ad.id}
          adId={ad.id}
          label={ad.label}
          color={ad.color}
          variant="bottom"
          className="flex-1"
        />
      ))}
    </div>
  );
}

function MailAds({ mailView }: { mailView: MailAdView }) {
  if (mailView === "mail1") {
    const ad = MAIL_ADS.mail1;
    return (
      <div className="mt-2">
        <AdBanner adId={ad.id} label={ad.label} color={ad.color} variant="bottom" />
      </div>
    );
  }

  if (mailView === "mail2") {
    const ad = MAIL_ADS.mail2;
    return (
      <div className="mt-2">
        <AdBanner adId={ad.id} label={ad.label} color={ad.color} variant="bottom" />
      </div>
    );
  }

  return (
    <div className="mt-2 flex flex-col gap-2">
      {MAIL_ADS.inbox.map((ad) => (
        <AdBanner key={ad.id} adId={ad.id} label={ad.label} color={ad.color} variant="bottom" />
      ))}
    </div>
  );
}

export default function SupportLayout({ category, mailView = "inbox", children }: SupportLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#c0c0c0]">
      <SupportHeader />
      <CategoryBar activeTab={category} />

      {category === "counselors" && (
        <div className="px-3 pt-2">
          <AdBanner
            adId={COUNSELOR_ADS.top.id}
            label={COUNSELOR_ADS.top.label}
            color={COUNSELOR_ADS.top.color}
            variant="bottom"
          />
        </div>
      )}

      {category === "chat" ? (
        <div className="flex flex-1">
          <main className="flex flex-1 flex-col p-3">
            <div className="retro-panel flex-1 p-3">{children}</div>
            <div className="mt-2 flex flex-row gap-2 lg:hidden">
              {CHAT_ADS.sidebar.map((ad) => (
                <AdBanner
                  key={ad.id}
                  adId={ad.id}
                  label={ad.label}
                  color={ad.color}
                  variant="sidebar"
                  className="flex-1"
                />
              ))}
            </div>
            <div className="mt-2">
              <AdBanner
                adId={CHAT_ADS.bottom.id}
                label={CHAT_ADS.bottom.label}
                color={CHAT_ADS.bottom.color}
                variant="bottom"
              />
            </div>
          </main>

          <aside className="hidden shrink-0 flex-row gap-2 p-2 lg:flex">
            {CHAT_ADS.sidebar.map((ad) => (
              <AdBanner
                key={ad.id}
                adId={ad.id}
                label={ad.label}
                color={ad.color}
                variant="sidebar"
              />
            ))}
          </aside>
        </div>
      ) : (
        <main className="flex flex-1 flex-col p-3">
          <div className="retro-panel flex-1 p-3">{children}</div>
          {category === "counselors" && <CounselorAds />}
          {category === "mail" && <MailAds mailView={mailView} />}
        </main>
      )}

      <SupportFooter />
    </div>
  );
}
