import { type KeyboardEvent, type PointerEvent, useRef } from "react";

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-10, 0],
  ArrowRight: [10, 0],
  ArrowUp: [0, -10],
  ArrowDown: [0, 10],
};

// The button's bottom centre is the point it marks.
function pinTip(button: HTMLElement) {
  const box = button.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.bottom };
}

/** `left` and `top` are fractions of the map. `onMove` gets the pin tip's new position on screen. */
export function MapPin({
  left,
  top,
  onMove,
}: {
  left: number;
  top: number;
  onMove: (clientX: number, clientY: number) => void;
}) {
  const grab = useRef({ x: 0, y: 0 });

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    const tip = pinTip(event.currentTarget);
    grab.current = { x: tip.x - event.clientX, y: tip.y - event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLButtonElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    onMove(event.clientX + grab.current.x, event.clientY + grab.current.y);
  }

  function nudge(event: KeyboardEvent<HTMLButtonElement>) {
    const step = arrows[event.key];
    if (!step) return;
    event.preventDefault();
    const tip = pinTip(event.currentTarget);
    onMove(tip.x + step[0], tip.y + step[1]);
  }

  return (
    <button
      type="button"
      aria-label="Restaurant pin, use the arrow keys to move it"
      onPointerDown={startDrag}
      onPointerMove={drag}
      onKeyDown={nudge}
      style={{ left: `${left * 100}%`, top: `${top * 100}%` }}
      className="absolute h-[70px] w-[50.4px] -translate-x-1/2 -translate-y-full cursor-grab touch-none rounded-3xl active:cursor-grabbing"
    >
      <svg
        aria-hidden
        width="50.4"
        height="82"
        viewBox="-21.525 -59.79 43.05 70.04"
        className="pointer-events-none absolute top-0 left-0"
      >
        <ellipse cy="4" rx="14" ry="5" fillOpacity=".2" />
        <path
          d="M0 0C-12 -18 -20 -28 -20 -38A20 20 0 0 1 20 -38C20 -28 12 -18 0 0Z"
          strokeWidth="3"
          className="fill-brand stroke-white"
        />
        <circle cy="-38" r="7" fill="white" />
      </svg>
    </button>
  );
}
