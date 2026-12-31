import type { Metadata } from "next";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Login",
  description: "Log in to Your Order Jet, the restaurant online ordering system.",
};

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Login</h1>
      <LoginForm />
    </>
  );
}
