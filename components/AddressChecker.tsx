"use client";

import { useState, useRef } from "react";
import { geocodeAddress } from "@/lib/geo";
import type { AddressResult } from "@/lib/types";

interface Props {
  onSuccess: (result: AddressResult) => void;
  defaultValue?: string;
}

type Status = "idle" | "loading" | "success" | "error";

export default function AddressChecker({ onSuccess, defaultValue = "" }: Props) {
  const [address, setAddress] = useState(defaultValue);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function handleCheck() {
    if (!address.trim()) {
      setStatus("error");
      setErrorMsg("Please enter your street address.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      const result = await geocodeAddress(address);

      if (!result) {
        setStatus("error");
        setErrorMsg("Address not found. Please try a full street address.");
        return;
      }

      setStatus("success");
      onSuccess(result);
    }, 300);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleCheck();
  }

  return (
    <div id="address-checker" className="w-full">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={address}
          onChange={(e) => {
            setAddress(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          onKeyDown={handleKeyDown}
          placeholder="Enter your street address (e.g. 123 Main St, Taylor, MI)"
          className="flex-1 border-2 border-gray-200 rounded-2xl px-4 py-3 text-brand-dark font-body focus:outline-none focus:border-brand-blue transition-colors"
          aria-label="Street address"
        />
        <button
          onClick={handleCheck}
          disabled={status === "loading"}
          className="bg-brand-blue hover:bg-brand-blue-dark disabled:opacity-60 text-white font-body font-bold px-6 py-3 rounded-full transition-colors whitespace-nowrap"
        >
          {status === "loading" ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Checking…
            </span>
          ) : (
            "Check My Area"
          )}
        </button>
      </div>

      {status === "error" && (
        <div className="mt-3 text-sm text-red-600 font-body">
          {errorMsg}{" "}
          <a href="/out-of-area" className="underline hover:text-red-800">
            Request service in your area →
          </a>
        </div>
      )}

      {status === "success" && (
        <div className="mt-3 text-sm text-brand-green font-body font-bold">
          ✅ Great news — we serve your area!
        </div>
      )}
    </div>
  );
}
