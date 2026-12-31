import { Open_Sans, Red_Hat_Display } from "next/font/google";
import Image from "next/image";

const openSans = Open_Sans({ subsets: ["latin"] });
const redHat = Red_Hat_Display({ subsets: ["latin"] });

/** The photo, logo and tagline around the login and forgot password cards. */
export default function LoginLayout({ children }: LayoutProps<"/login">) {
  return (
    <main className={`relative isolate grid min-h-dvh place-items-center bg-black px-4 py-10 ${openSans.className}`}>
      <Image src="/login-background.jpg" alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/40" />
      <div className="flex w-full max-w-[500px] flex-col items-center">
        <Image src="/your-order-jet-logo.png" alt="Your Order Jet" width={182} height={60} preload />
        <p className={`mt-4 mb-6 text-center text-xl/7 font-semibold text-white ${redHat.className}`}>
          Restaurant Online Ordering System
        </p>
        {children}
      </div>
    </main>
  );
}
