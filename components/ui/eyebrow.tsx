/** The small label above a screen's heading. */
export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="font-mono text-xs/4 font-semibold tracking-[1.2px] text-brand uppercase">{children}</p>
  );
}
