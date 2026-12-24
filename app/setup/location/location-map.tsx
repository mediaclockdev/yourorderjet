"use client";

import { useRef } from "react";
import { useStepState } from "../use-step-state";
import { AddressCard } from "./_components/address-card";
import { art, MapArtwork } from "./_components/map-artwork";
import { MapControls } from "./_components/map-controls";
import { MapPin } from "./_components/map-pin";

const defaults = { zoom: 1, center: { x: 464, y: 480 }, pin: { x: 458.146, y: 515.12 } };
const MIN_ZOOM = 0.75; // the whole artwork exactly covers the screen
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.25;

export default function LocationMap() {
  const [view, setView] = useStepState("location.view", defaults);
  const [satellite, setSatellite] = useStepState("location.satellite", false);

  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);

  const px = (view.pin.x - art.x) / art.width;
  const py = (view.pin.y - art.y) / art.height;
  const cx = (view.center.x - art.x) / art.width;
  const cy = (view.center.y - art.y) / art.height;

  function toMap(clientX: number, clientY: number) {
    const box = stage.current!.getBoundingClientRect();
    return {
      x: art.x + ((clientX - box.left) / box.width) * art.width,
      y: art.y + ((clientY - box.top) / box.height) * art.height,
    };
  }

  // Measured, because the CSS clamps may have shifted the stored center.
  function screenCenter() {
    const box = root.current!.getBoundingClientRect();
    return toMap(box.left + box.width / 2, box.top + box.height / 2);
  }

  // Keeps the pin on screen and out from under the card and the hint.
  function movePin(clientX: number, clientY: number) {
    const box = root.current!.getBoundingClientRect();
    const top = card.current!.getBoundingClientRect().bottom + 76;
    const x = Math.min(Math.max(clientX, box.left + 28), box.right - 28);
    const y = Math.max(Math.min(clientY, box.bottom - 72), top);
    setView({ ...view, pin: toMap(x, y), center: screenCenter() });
  }

  // Zooms around the pin, so it stays where it is on screen.
  function zoomBy(step: number) {
    const center = screenCenter();
    const zoom = view.zoom + step;
    const ratio = view.zoom / zoom;
    setView({
      ...view,
      zoom,
      center: {
        x: view.pin.x + (center.x - view.pin.x) * ratio,
        y: view.pin.y + (center.y - view.pin.y) * ratio,
      },
    });
  }

  return (
    <div
      ref={root}
      className="@container-size relative h-full min-h-150 max-lg:min-h-180 max-[23rem]:min-h-210 overflow-clip bg-sand"
    >
      {/* CSS does the cover sizing and the clamping: outer clamp = no blank edges, inner = pin on screen. */}
      <div
        ref={stage}
        className="absolute"
        style={{
          "--w": `max(100cqw, ${(100 * art.width) / art.height}cqh) * ${view.zoom / MIN_ZOOM}`,
          "--h": `var(--w) * ${art.height / art.width}`,
          width: "calc(var(--w))",
          height: "calc(var(--h))",
          left: `clamp(100cqw - var(--w), clamp(28px - ${px} * var(--w), 50cqw - ${cx} * var(--w), 100cqw - 28px - ${px} * var(--w)), 0px)`,
          top: `clamp(100cqh - var(--h), clamp(76px - ${py} * var(--h), 50cqh - ${cy} * var(--h), 100cqh - 72px - ${py} * var(--h)), 0px)`,
        } as React.CSSProperties}
      >
        <MapArtwork pin={view.pin} satellite={satellite} />
        <MapPin left={px} top={py} onMove={movePin} />
      </div>

      <MapControls
        canZoomIn={view.zoom < MAX_ZOOM}
        canZoomOut={view.zoom > MIN_ZOOM}
        onZoomIn={() => zoomBy(ZOOM_STEP)}
        onZoomOut={() => zoomBy(-ZOOM_STEP)}
        satellite={satellite}
        onSatelliteChange={setSatellite}
        onReset={() => setView(defaults)}
      />

      <p className="absolute bottom-3 left-4 mr-4 rounded-2xl border border-line/40 bg-white/90 px-3 py-1 text-xs/4 font-medium tracking-[0.2px] text-muted">
        Drag pin or edit address to adjust pickup &amp; delivery center
      </p>

      <AddressCard ref={card} />
    </div>
  );
}
