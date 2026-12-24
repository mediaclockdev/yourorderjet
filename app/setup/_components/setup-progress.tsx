export function SetupProgress({ label, progress }: { label: string; progress: number }) {
  return (
    <div className="border-t border-line/40 bg-sand/60 p-4 text-xs/4 font-medium tracking-[0.2px] text-muted">
      <div className="flex justify-between">
        <span id="setup-progress">{label}</span>
        <span className="font-mono font-semibold text-ink">{progress}%</span>
      </div>
      <div
        role="progressbar"
        aria-labelledby="setup-progress"
        aria-valuenow={progress}
        className="mt-2 h-2 overflow-hidden rounded-full bg-track"
      >
        <div className="h-full rounded-full bg-leaf" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-2.5">
        Storefront status: <span className="font-semibold text-brand">Draft</span>
      </p>
    </div>
  );
}
