import { Icon } from "@/components/ui/icon";

export function MapControls({
  canZoomIn,
  canZoomOut,
  onZoomIn,
  onZoomOut,
  satellite,
  onSatelliteChange,
  onReset,
}: {
  canZoomIn: boolean;
  canZoomOut: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  satellite: boolean;
  onSatelliteChange: (satellite: boolean) => void;
  onReset: () => void;
}) {
  return (
    <>
      <div className="absolute top-4 left-4 flex divide-x divide-line/40 overflow-hidden rounded-full border border-line/50 bg-white shadow-sm @min-[928px]:flex-col @min-[928px]:divide-x-0 @min-[928px]:divide-y">
        <button
          type="button"
          aria-label="Zoom in"
          disabled={!canZoomIn}
          onClick={onZoomIn}
          className="grid size-10 place-items-center -outline-offset-4 disabled:*:opacity-30"
        >
          <Icon name="zoom-in" width={20} height={28} />
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          disabled={!canZoomOut}
          onClick={onZoomOut}
          className="grid size-10 place-items-center -outline-offset-4 disabled:*:opacity-30"
        >
          <Icon name="zoom-out" width={20} height={28} />
        </button>
      </div>

      <div className="absolute top-4 right-4 flex items-center gap-2">
        <div
          role="group"
          aria-label="Map type"
          className="flex rounded-full border border-line/50 bg-white p-1 text-sm/5 tracking-[0.1px] shadow-sm"
        >
          {["Map", "Satellite"].map((type) => {
            const active = satellite === (type === "Satellite");
            return (
              <button
                key={type}
                type="button"
                aria-pressed={active}
                onClick={() => onSatelliteChange(type === "Satellite")}
                className={`rounded-full px-3.5 py-1.5 ${
                  active ? "bg-brand-soft/70 font-semibold text-brand" : "font-medium text-muted"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-label="Re-centre map and reset pin"
          onClick={onReset}
          className="grid size-10 place-items-center rounded-full border border-line/50 bg-white shadow-sm"
        >
          <Icon name="locate" width={20} height={28} />
        </button>
      </div>
    </>
  );
}
