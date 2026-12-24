import Link from "next/link";
import type { MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useWebsite } from "../../use-step-state";
import { tableCode, tableQrPdf } from "./table-qr-pdf";

function Code({ table }: { table: number }) {
  return <span className="font-mono font-semibold whitespace-nowrap text-ink">{tableCode(table)}</span>;
}

/** `tables` is undefined while the number of tables is invalid. */
export function QrCards({ tables }: { tables?: number }) {
  const { url } = useWebsite();

  function download(event: MouseEvent<HTMLButtonElement>) {
    if (!event.currentTarget.form?.reportValidity() || !url || !tables) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(tableQrPdf(url, tables));
    link.download = "table-qr-codes.pdf";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
  }

  return (
    <div className="mt-5 flex flex-wrap items-center justify-end gap-x-4 gap-y-3 rounded-2xl border border-line/50 bg-white px-4 py-3">
      <Icon name="qr" width={20} height={20} />
      <p className="min-w-0 flex-[1_1_12rem] text-xs/4 font-medium tracking-[0.2px] text-muted">
        Printable table QR cards for{" "}
        {tables ? (
          <>
            <Code table={1} />
            {tables > 1 && (
              <>
                {" "}
                to <Code table={tables} />
              </>
            )}
          </>
        ) : (
          "your tables"
        )}{" "}
        will be generated automatically once your menu is published.
      </p>
      {url ? (
        <Button variant="outline" onClick={download} className="inline-flex items-center gap-2">
          <Icon name="download" height={16} />
          Download QR
        </Button>
      ) : (
        <Link href="/setup/website" className="text-sm/5 font-medium text-brand underline underline-offset-2">
          Add a website domain to download QR codes
        </Link>
      )}
    </div>
  );
}
