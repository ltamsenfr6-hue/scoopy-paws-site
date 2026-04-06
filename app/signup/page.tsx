import { Suspense } from "react";
import SignupClient from "./SignupClient";

export const metadata = {
  title: "Sign Up | Scoopy Paws",
  description: "Start your weekly dog waste removal service in Downriver Detroit.",
};

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center font-body text-brand-gray">Loading…</div>}>
      <SignupClient />
    </Suspense>
  );
}
