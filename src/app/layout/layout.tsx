import { SidebarProvider, SidebarTrigger } from '#/shared/ui/sidebar.tsx';
import { Header } from '#/widgets/header';
import { AppSidebar } from '#/widgets/sidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <SidebarProvider>
        <main className="flex justify-between ">
          <AppSidebar />
          <SidebarTrigger className=" absolute right-0" />
          {children}
        </main>
      </SidebarProvider>
    </>
  );
}
