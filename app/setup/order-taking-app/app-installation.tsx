"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { encode } from "uqr";
import { Button, ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TakingOrdersCard } from "../_components/taking-orders-card";
import { OrdersPhone } from "./orders-phone";

// ponytail: the app has no download page yet, so scanning the code says so. Put its web address here once there is one.
const APP_LINK = "The Your Order Jet app is not available to download yet.";

function QrCode() {
  const { data, size } = encode(APP_LINK, { ecc: "M", border: 0 });
  const path = data.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : ""))).join("");
  return (
    <svg
      role="img"
      aria-label="QR code for the order taking app"
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className="mt-7 size-[180px]"
    >
      <path d={path} />
    </svg>
  );
}

export default function AppInstallation() {
  const [view, setView] = useState<"start" | "qr" | "email">("start");
  const content = useRef<HTMLDivElement>(null);

  // The button that was pressed goes away, so focus moves to what replaced it.
  function show(next: typeof view) {
    flushSync(() => setView(next));
    content.current?.focus();
  }

  return (
    <TakingOrdersCard
      step="Order taking app"
      title="App Installation"
      next={
        <ButtonLink href="/setup/alert-call" className="px-6! py-3! font-medium!">
          Next
          <Icon name="arrow-right-white" className="-my-0.5" />
        </ButtonLink>
      }
      picture={<OrdersPhone />}
    >
      <div ref={content} tabIndex={-1} className="text-sm/6 font-medium outline-none">
        {view === "start" && (
          <>
            <p className="max-w-[320px] text-base/6">
              Receive orders by turning your device into an order receiving machine.
            </p>
            <h2 className="mt-6 text-sm/5 text-muted">Requirements:</h2>
            <ul className="mt-3 space-y-3">
              <li className="flex items-center gap-3">
                <Icon name="apple" width={22} height={24} />
                Apple iOS 15+
              </li>
              <li className="flex items-center gap-3">
                <Icon name="google-play" width={22} height={24} />
                Android 8.0+
              </li>
            </ul>
            <Button variant="outline" onClick={() => show("qr")} className="mt-7 inline-flex items-center gap-2 font-medium!">
              <Icon name="qr" height={16} />
              Get App Link
            </Button>
          </>
        )}
        {view === "qr" && (
          <>
            <h2>Scan the QR code</h2>
            <p className="mt-5 max-w-[300px]">Open and scan the QR code using your phone&apos;s camera.</p>
            <QrCode />
            {/* ponytail: there is no backend, so no email goes out. Send it here before showing "Email sent". */}
            <Button variant="link" onClick={() => show("email")} className="mt-12 inline-flex items-center gap-2 text-sm/5!">
              I want to use Email instead
              <Icon name="arrow-right" />
            </Button>
          </>
        )}
        {view === "email" && (
          <>
            <h2 className="flex items-center gap-2.5">
              <span className="grid size-6 place-items-center rounded-full bg-[#76c06a] text-white">
                <Icon name="check" width={18} height={18} tint />
              </span>
              Email sent
            </h2>
            <p className="mt-4 max-w-[310px]">Grab your phone and check your Email to install the app.</p>
            <Button variant="link" onClick={() => show("qr")} className="mt-6 text-sm/5!">
              Use the QR code instead
            </Button>
          </>
        )}
      </div>
    </TakingOrdersCard>
  );
}
