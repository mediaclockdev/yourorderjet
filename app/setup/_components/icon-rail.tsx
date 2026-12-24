import { Icon } from "@/components/ui/icon";
import { MenuLink } from "./menu";

function RailButton({ name, icon }: { name: string; icon: string }) {
  return (
    <button type="button" disabled aria-label={name} className="grid size-11 place-items-center">
      <Icon name={icon} width={icon === "more" ? 16 : 20} height={icon === "more" ? 4 : 28} />
    </button>
  );
}

export function IconRail() {
  return (
    <nav
      aria-label="Admin sections"
      className="flex w-16 shrink-0 flex-col items-center gap-2 overflow-y-auto border-r border-line/40 bg-sand py-4"
    >
      <MenuLink
        href="/setup/profile"
        aria-label="Setup"
        aria-current="true"
        className="grid size-11 shrink-0 place-items-center rounded-3xl bg-brand-soft"
      >
        <Icon name="setup" width={20} height={28} />
      </MenuLink>
      <RailButton name="Promotions and offers" icon="offers" />
      <RailButton name="Reports" icon="reports" />
      <RailButton name="More" icon="more" />
      <div className="mt-auto border-t border-line/30 pt-4">
        <RailButton name="Settings" icon="settings" />
      </div>
    </nav>
  );
}
