import Image from "next/image";
import { Icon } from "@/components/ui/icon";

/** A sample of the shared app: a map with the restaurant's pin, and its photo below. Grey while in review. */
export function AppPhone({ review = false }: { review?: boolean }) {
  const label = "fill-neutral-500 text-[7px] font-medium";
  return (
    <div
      className={`overflow-hidden rounded-t-3xl border-x-[6px] border-t-[6px] bg-white ${
        review ? "w-[152px] border-[#3d4654]" : "w-[212px] border-ink"
      }`}
    >
      <div className="relative">
        <svg viewBox="0 0 200 160" className="block w-full">
          <rect width="200" height="160" fill={review ? "#e3e5e9" : "#e9edf0"} />
          {review ? (
            <>
              <path d="M-5 60L210 20M-5 130L210 80M30-5L70 165M110-5L90 165M160-5L190 165M0 100L120 165M60 0L200 130" stroke="#fff" strokeWidth="8" fill="none" />
              <path d="M44 62l30 8-6 20-30-8zM118 92l34-8 6 22-34 8z" fill="#c3c9d1" />
            </>
          ) : (
            <>
              <path d="M0 0h52L12 160H0zM182 40l18-8v128h-36z" fill="#a5cdf2" />
              <path d="M76 0h40l-14 56-38-10z" fill="#cbe5b9" />
              <path d="M36 30L186 74M26 98L176 144M70 0L38 150M122 0L80 160M166 20L130 160" stroke="#fff" strokeWidth="3" fill="none" />
              <path d="M56 58L182 94M30 82L164 122" stroke="#fbe08f" strokeWidth="3" fill="none" />
              <text x="26" y="74" className={label}>Times Square</text>
              <text x="98" y="84" className={label}>Rockefeller Center</text>
              <text x="64" y="142" className="fill-[#5b8def] text-[7px] font-medium">Empire State Building</text>
            </>
          )}
        </svg>
        <Icon name="menu" width={14} height={14} className="absolute top-2.5 left-2.5" />
        <span className={`absolute text-[#d23b30] ${review ? "top-[38%] left-[43%]" : "top-[60%] left-[29%]"}`}>
          <Icon name="place" width={26} height={26} tint className="block" />
        </span>
        {review ? (
          <span className="absolute right-2 bottom-2 grid size-6 place-items-center rounded-full bg-white shadow-sm">
            <Icon name="locate" width={12} height={12} />
          </span>
        ) : (
          <>
            <span className="absolute top-2 right-2 rounded-sm bg-white px-2 py-1 text-[8px]/3 font-semibold shadow-xs">
              Restaurant Pronto
            </span>
            <span className="absolute top-[18%] right-[24%] text-[#58a94c]">
              <Icon name="place" width={20} height={20} tint className="block" />
            </span>
          </>
        )}
      </div>
      <div className={`relative isolate p-2.5 text-white ${review ? "h-[76px]" : "h-[92px]"}`}>
        <Image src="/cuisines/pizza.jpg" alt="" fill sizes="212px" className="-z-10 object-cover object-[50%_80%] brightness-[0.6]" />
        <div className="flex items-center justify-between gap-1">
          <span className={`font-semibold whitespace-nowrap ${review ? "text-[8px]/3" : "text-[10px]/4"}`}>Restaurant Pronto</span>
          <span className={`rounded-[2px] px-1.5 py-0.5 text-[6px]/2 font-bold ${review ? "bg-[#58a94c]" : "border border-white/70 bg-black/40"}`}>
            {review ? "ONLINE" : "PRE-ORDER"}
          </span>
        </div>
        <div className="mt-0.5 flex justify-between text-[7px]/3">
          <span>{review ? "Pizza, Burger" : "Pizza, Italian"}</span>
          <span>{review ? "0.6 km" : "1.9 mi"}</span>
        </div>
      </div>
    </div>
  );
}
