import { Header } from "./_components/header";
import { IconRail } from "./_components/icon-rail";
import { Main, MenuPanel, MenuProvider, SkipLink } from "./_components/menu";
import { SetupSidebar } from "./_components/setup-sidebar";

export default function SetupLayout({ children }: LayoutProps<"/setup">) {
  return (
    <MenuProvider>
      <div className="flex h-dvh flex-col">
        <SkipLink />
        <Header />
        <div className="flex min-h-0 flex-1">
          <MenuPanel>
            <IconRail />
            <SetupSidebar />
          </MenuPanel>
          <Main>{children}</Main>
        </div>
      </div>
    </MenuProvider>
  );
}
