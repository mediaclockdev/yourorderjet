"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TakingOrdersCard } from "../_components/taking-orders-card";
import { useStepState } from "../use-step-state";

// ponytail: a made-up phone ring. Play the recorded alert call instead once there is one.
function ring() {
  const audio = new AudioContext();
  const volume = audio.createGain();
  volume.gain.value = 0;
  volume.connect(audio.destination);
  for (const start of [0, 0.6, 1.8, 2.4]) {
    volume.gain.setTargetAtTime(0.12, audio.currentTime + start, 0.01);
    volume.gain.setTargetAtTime(0, audio.currentTime + start + 0.4, 0.01);
  }
  for (const pitch of [400, 450]) {
    const tone = audio.createOscillator();
    tone.frequency.value = pitch;
    tone.connect(volume);
    tone.start();
    tone.stop(audio.currentTime + 3);
  }
  return audio;
}

function CallPhone() {
  return (
    <div className="w-[200px] self-end rounded-t-3xl bg-ink px-2.5 pt-3 pb-5 max-sm:mt-2">
      <div className="mx-auto h-1 w-10 rounded-full bg-muted" />
      <div className="mt-2.5 flex h-[306px] flex-col items-center justify-between rounded-2xl bg-white px-4 pt-7 pb-10">
        <span className="grid size-[84px] place-items-center rounded-full bg-track">
          <Icon name="phone-incoming" width={26} height={26} />
        </span>
        <div className="flex w-full gap-2.5 text-white">
          <span className="grid h-8 flex-1 place-items-center rounded-full bg-leaf">
            <Icon name="phone" width={16} height={16} tint />
          </span>
          <span className="grid h-8 flex-1 place-items-center rounded-full bg-[#ab2b25]">
            <Icon name="call-end" width={18} height={18} tint />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function AlertCall() {
  const router = useRouter();
  const [phone, setPhone] = useStepState("orders.supervisorPhone", "");
  const playing = useRef<AudioContext>(null);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/setup/menu");
      }}
    >
      <TakingOrdersCard
        step="Alert call"
        title="Alert call"
        next={
          <Button type="submit" className="px-6! py-3! font-medium!">
            Next
            <Icon name="arrow-right-white" className="-my-0.5" />
          </Button>
        }
        picture={<CallPhone />}
      >
        <p className="text-sm/6 font-medium">
          Get an alert call in case an order couldn&apos;t be pushed to the order taking app in real-time.
        </p>
        <button
          type="button"
          onClick={() => {
            // Pressing it again starts over instead of ringing twice at once.
            playing.current?.close();
            playing.current = ring();
          }}
          className="mt-6 flex h-[68px] w-full items-center overflow-hidden rounded-3xl border border-line/70 bg-sand/40 text-left text-sm/5 font-medium hover:bg-sand"
        >
          <span className="grid h-full w-[66px] place-items-center border-r border-line/70 bg-white">
            <Icon name="play-circle" width={28} height={28} />
          </span>
          <span className="px-5">Play notification</span>
        </button>
        <label className="mt-6 block text-xs/4 font-medium tracking-[0.2px]">
          Phone number of the ordering supervisor in the restaurant:
          <span className="mt-2 flex h-12 overflow-hidden rounded-2xl border border-line bg-white outline-offset-2 outline-brand has-focus-visible:outline-2">
            <span className="grid w-12 shrink-0 place-items-center border-r border-line bg-sand/60">
              <Icon name="phone" width={16} height={16} />
            </span>
            <input
              name="supervisor-phone"
              type="tel"
              autoComplete="off"
              placeholder="Phone number (optional)"
              pattern="\s*(\d\s*){10}"
              title="Enter a 10-digit phone number, such as 0400000000"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="min-w-0 flex-1 px-3.5 text-sm/[22px] outline-none placeholder:text-muted/75"
            />
          </span>
        </label>
      </TakingOrdersCard>
    </form>
  );
}
