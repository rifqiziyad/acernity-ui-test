"use client";
import React from "react";
import { useRouter } from "next/navigation";

export const Navigator = () => {
  const router = useRouter();
  return (
    <div>
      <button
        className="px-4 py-2 rounded-md border border-black bg-white text-black text-sm hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] transition duration-200"
        onClick={() => router.push("/")}
      >
        home
      </button>
      <button
        className="px-4 py-2 rounded-md border border-black bg-white text-black text-sm hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] transition duration-200"
        onClick={() => router.push("/timeline")}
      >
        timeline
      </button>
    </div>
  );
};
