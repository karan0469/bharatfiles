import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AdSpace } from "@/components/AdSpace";

interface LayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
}

export function Layout({ children, showSidebar = false }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <AdSpace size="banner" className="my-3 hidden md:flex" />
      <div className="flex flex-1">
        <main className={`flex-1 ${showSidebar ? "" : ""}`}>{children}</main>
        {showSidebar && (
          <aside className="hidden w-[320px] shrink-0 p-4 lg:block">
            <div className="sticky top-20">
              <AdSpace size="sidebar" />
            </div>
          </aside>
        )}
      </div>
      <Footer />
    </div>
  );
}
