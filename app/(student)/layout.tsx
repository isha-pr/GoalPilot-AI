import AppSidebar from "@/components/shared/AppSidebar";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-neutral-50">
      <AppSidebar role="student" />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
