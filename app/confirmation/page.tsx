import { Suspense } from "react";
import ConfirmationClient from "./ConfirmationClient";

export const metadata = {
  title: "You're on the list! | Scoopy Paws",
};

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center font-body text-brand-gray">Loading…</div>}>
      <ConfirmationClient />
    </Suspense>
  );
}
