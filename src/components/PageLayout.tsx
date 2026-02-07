import { Suspense } from "react";
import Sidebar from "./Sidebar";

interface PageLayoutProps {
  children: React.ReactNode;
  fullWidth?: boolean;
}

function SidebarFallback() {
  return (
    <aside className="space-y-8">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200 animate-pulse">
        <div className="h-5 bg-stone-200 rounded w-24 mb-3" />
        <div className="space-y-2">
          <div className="h-3 bg-stone-200 rounded" />
          <div className="h-3 bg-stone-200 rounded w-3/4" />
        </div>
      </div>
    </aside>
  );
}

export default function PageLayout({
  children,
  fullWidth = false,
}: PageLayoutProps) {
  if (fullWidth) {
    return <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">{children}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
        <div>{children}</div>
        <div className="hidden lg:block">
          <Suspense fallback={<SidebarFallback />}>
            <Sidebar />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
