import type { ReactNode } from "react";
import { BagDrawer } from "@/components/site/BagDrawer";
import { BagProvider } from "@/components/site/BagProvider";
import { EnquiryModal } from "@/components/site/EnquiryModal";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { CursorBlob } from "@/components/motion/CursorBlob";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { getSettings } from "@/lib/data";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  return (
    <BagProvider store={{ storeName: settings.storeName, whatsapp: settings.whatsapp, phone: settings.phone }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-cherry focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <SmoothScroll />
      <CursorBlob />
      <Header announcement={settings.announcement} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer settings={settings} />
      <BagDrawer />
      <EnquiryModal />
      <WhatsAppFab />
    </BagProvider>
  );
}
