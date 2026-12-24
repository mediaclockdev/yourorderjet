"use client";

import Link from "next/link";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { Icon } from "@/components/ui/icon";

// On small screens the rail and sidebar are a menu that replaces the page. These parts share its state.
const MenuContext = createContext<{
  open: boolean;
  toggle: () => void;
  leave: () => void;
  button: RefObject<HTMLButtonElement | null>;
  main: RefObject<HTMLElement | null>;
} | null>(null);

function useMenu() {
  const menu = use(MenuContext);
  if (!menu) throw new Error("Menu components must be inside MenuProvider");
  return menu;
}

export function MenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // The open menu replaces main on small screens, so main must be visible again before it can take focus.
  function leave() {
    if (!open) return;
    flushSync(() => setOpen(false));
    main.current?.focus();
  }

  return (
    <MenuContext value={{ open, toggle: () => setOpen(!open), leave, button, main }}>
      {children}
    </MenuContext>
  );
}

export function SkipLink() {
  const { leave } = useMenu();
  return (
    <a
      href="#main"
      onClick={leave}
      className="sr-only z-50 rounded-full bg-white text-sm font-medium text-brand focus:not-sr-only focus:absolute focus:px-4 focus:py-2 focus:top-3 focus:left-3"
    >
      Skip to content
    </a>
  );
}

export function MenuButton() {
  const { open, toggle, button } = useMenu();
  return (
    <button
      ref={button}
      type="button"
      aria-label="Setup menu"
      aria-expanded={open}
      aria-controls="setup-menu"
      onClick={toggle}
      className="grid size-9 shrink-0 place-items-center rounded-full lg:hidden"
    >
      <Icon name="menu" width={20} height={20} />
    </button>
  );
}

/** A link inside the menu: closes it and moves focus to the page. */
export function MenuLink(props: ComponentProps<typeof Link>) {
  const { leave } = useMenu();
  return <Link onClick={leave} {...props} />;
}

export function MenuPanel({ children }: { children: ReactNode }) {
  const { open } = useMenu();
  return (
    <div id="setup-menu" className={`${open ? "flex" : "hidden"} min-w-0 flex-1 lg:flex lg:flex-none`}>
      {children}
    </div>
  );
}

export function Main({ children }: { children: ReactNode }) {
  const { open, main } = useMenu();
  return (
    <main
      ref={main}
      id="main"
      tabIndex={-1}
      className={`relative min-w-0 flex-1 overflow-y-auto outline-none ${open ? "max-lg:hidden" : ""}`}
    >
      {children}
    </main>
  );
}
