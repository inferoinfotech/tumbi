import { Suspense, type ReactNode } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { PanelSkeleton } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

async function Gate({ children }: { children: ReactNode }) {
  await requireAdmin();
  return <>{children}</>;
}

export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={<aside className="fixed inset-y-3 left-3 z-30 hidden w-64 rounded-[2rem] bg-cherry lg:block" />}>
        <AdminNav />
      </Suspense>
      <div className="px-4 py-6 sm:px-8 lg:ml-[17.5rem] lg:py-10">
        <Suspense fallback={<PanelSkeleton header />}>
          <Gate>{children}</Gate>
        </Suspense>
      </div>
    </>
  );
}
