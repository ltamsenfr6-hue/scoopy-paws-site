import { Suspense } from "react";
import OutOfAreaClient from "./OutOfAreaClient";

export const metadata = {
  title: "Out of Area | Scoopy Paws",
  description: "We're growing! Request service in your area.",
};

export default function OutOfAreaPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center font-body text-brand-gray">Loading…</div>}>
      <OutOfAreaClient />
    </Suspense>
  );
}
