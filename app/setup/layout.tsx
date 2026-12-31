import { SetupShell } from "./_components/setup-shell";

export default function SetupLayout({ children }: LayoutProps<"/setup">) {
  return <SetupShell>{children}</SetupShell>;
}
