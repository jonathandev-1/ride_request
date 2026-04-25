import { AppNavbar } from "@/frontend/components/layout/AppNavbar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppNavbar />
      <main className="flex-1 sm:pt-16 pb-20 sm:pb-0 overflow-auto">
        {children}
      </main>
    </div>
  );
}
