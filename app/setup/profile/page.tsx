import type { Metadata } from "next";
import ProfileForm from "./profile-form";

export const metadata: Metadata = { title: "Restaurant Profile" };

export default function Page() {
  return <ProfileForm />;
}
