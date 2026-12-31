import type { ReactNode } from "react";
import { Header } from "./header";
import { IconRail } from "./icon-rail";
import { Main, MenuPanel, MenuProvider, SkipLink } from "./menu";
import { SetupSidebar } from "./setup-sidebar";

export function SetupShell({ children }: { children?: ReactNode }) {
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
