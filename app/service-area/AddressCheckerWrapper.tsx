"use client";

import { useRouter } from "next/navigation";
import AddressChecker from "@/components/AddressChecker";
import type { AddressResult } from "@/lib/types";

export default function AddressCheckerWrapper() {
  const router = useRouter();

  function handleSuccess(result: AddressResult) {
    router.push(`/signup?address=${encodeURIComponent(result.address)}&addressDisplay=${encodeURIComponent(result.addressDisplay)}`);
  }

  return <AddressChecker onSuccess={handleSuccess} />;
}
