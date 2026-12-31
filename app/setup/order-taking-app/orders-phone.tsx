const orders = [
  { name: "Jenny Wilson", status: "Pending...", color: "text-muted", value: "0:23", late: true },
  { name: "142 Brunswick St", status: "Pending...", color: "text-muted", value: "0:57", late: true },
  { name: "Wade Warren", status: "Accepted & printed", color: "text-leaf", value: "$29.00" },
  { name: "Kathleen Lopes", status: "Missed", color: "text-alert", value: "2" },
];

/** A picture of the order taking app, with sample orders. */
export function OrdersPhone() {
  return (
    <div className="relative isolate grid size-[260px] xl:size-[290px] place-items-center self-center sm:my-10 max-sm:mb-14 max-sm:mt-6">
      <div className="absolute inset-0 -z-10 translate-y-4 rounded-full border border-line/50 bg-sand" />
      <div className="w-[196px] overflow-hidden rounded-2xl border-2 border-ink/85 bg-white pt-6 shadow-md">
        <div className="flex items-center justify-between px-3">
          <span className="text-sm/5 font-medium">Orders</span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-leaf" />
            <span className="text-sm/5 font-bold">⋮</span>
          </span>
        </div>
        <div className="mt-2 flex justify-between border-b border-line/50 px-3 text-[8px]/3 font-medium text-muted">
          <span className="border-b-2 border-brand pb-1.5 text-brand">All</span>
          <span>In progress</span>
          <span>Ready</span>
        </div>
        {orders.map((order, index) => (
          <div key={order.name}>
            {index === 2 && (
              <p className="border-b border-line/50 bg-sand px-3 py-2 font-mono text-[10px]/4 font-semibold tracking-wide text-muted">
                LAST 30 DAYS
              </p>
            )}
            <div className="flex items-center justify-between border-b border-line/50 px-3 py-1.5">
              <div>
                <p className="text-[10px]/4 font-medium">{order.name}</p>
                <p className={`text-[8px]/3 font-semibold ${order.color}`}>{order.status}</p>
              </div>
              <span className={`font-mono text-[9px]/3 font-semibold ${order.late ? "text-brand" : ""}`}>{order.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
