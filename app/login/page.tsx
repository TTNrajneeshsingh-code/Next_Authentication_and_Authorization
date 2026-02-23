"use client";

import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (status === "authenticated") {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        router.push("/dashboard");
      }
    }
  }, [status, countdown, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="retro-box p-4 font-bold animate-pulse">
          LOADING...
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 p-10 retro-box transform -rotate-1">
        {status === "authenticated" ? (
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 mb-6 retro-box bg-green-400 rotate-3">
              <span className="text-2xl">✓</span>
            </div>
            <h2 className="mt-6 text-3xl font-black uppercase tracking-wider text-gray-900 border-b-4 border-black pb-2">
              Access Granted
            </h2>
            <div className="mt-8 p-4 retro-box bg-blue-200 rotate-1">
              <p className="font-bold text-lg mb-2">Already logged in.</p>
              <p className="text-sm border-t-2 border-black pt-2">
                Redirecting in <span className="font-black text-2xl text-red-600 mx-1 animate-pulse">{countdown}</span>...
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="mt-2 text-4xl font-black uppercase tracking-widest text-gray-900 mb-2">
              System Login
            </h2>
            <div className="h-2 w-full bg-black mb-8"></div>
            
            <button
              onClick={() => signIn("google")}
              className="retro-button w-full flex items-center justify-center px-4 py-4 text-lg font-bold text-black uppercase tracking-wider"
            >
              <span className="mr-3 text-2xl">G</span>
              Sign in with Google
            </button>
            
            <p className="mt-8 text-xs font-bold uppercase tracking-widest">
              Please insert coin to continue
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
