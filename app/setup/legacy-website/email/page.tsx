import type { Metadata } from "next";
import WebmasterEmail from "./webmaster-email";

export const metadata: Metadata = { title: "Email your webmaster" };

export default function Page() {
  return <WebmasterEmail />;
}
