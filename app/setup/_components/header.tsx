import { Icon } from "@/components/ui/icon";
import { MenuButton } from "./menu";
import { StorefrontPreview } from "./storefront-preview";

export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line/50 bg-white px-4 max-[359px]:px-3 lg:px-6">
      <div className="flex items-center gap-3 max-[359px]:gap-2 lg:gap-4">
        <MenuButton />
        <div className="flex items-center gap-3 max-[359px]:gap-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-2xl bg-brand shadow-xs">
            <Icon name="logo-mark" width={20} height={28} />
          </span>
          <div className="whitespace-nowrap">
            <p className="font-display text-base/6 font-bold tracking-[0.1px]">Your Order Jet</p>
            <p className="font-mono text-xs/4 font-semibold tracking-[0.6px] text-brand">ADMIN PORTAL</p>
          </div>
        </div>
        <div className="mx-1 h-6 w-px bg-line/50 max-lg:hidden" />
        <p className="flex items-center gap-2 rounded-2xl border border-line/40 bg-sand px-3 py-1.5 text-sm/[22px] font-medium whitespace-nowrap max-lg:hidden">
          <span className="size-2 rounded-full bg-leaf" />
          Your Order Jet
        </p>
      </div>

      <div className="flex items-center gap-1 sm:gap-3">
        <StorefrontPreview />
        <button type="button" disabled aria-label="Help and support" className="grid size-9 place-items-center max-[359px]:hidden">
          <Icon name="help" width={20} height={28} />
        </button>
        <div className="flex items-center gap-2.5 border-line/40 sm:border-l sm:pl-2">
          <div className="text-right whitespace-nowrap max-sm:sr-only">
            <p className="text-sm/[22px] font-medium">Elena Rossi</p>
            <p className="text-xs/4 font-medium tracking-[0.2px] text-muted">Owner · Admin</p>
          </div>
          <span
            aria-hidden
            className="grid size-9 place-items-center rounded-full border border-line/50 bg-brand-soft text-sm/5 font-semibold tracking-[0.1px] text-brand"
          >
            ER
          </span>
        </div>
      </div>
    </header>
  );
}
