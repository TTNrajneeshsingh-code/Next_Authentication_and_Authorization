"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center p-8 border rounded-lg shadow-md">
      <h2 className="mb-4 text-2xl font-bold">Welcome!</h2>
      <p className="mb-6 text-gray-600">Not signed in</p>

      <button
        onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
        className="px-4 py-2 font-semibold text-white bg-blue-500 rounded hover:bg-blue-600"
      >
        Sign in using Google
      </button>
    </div>
  );
}
