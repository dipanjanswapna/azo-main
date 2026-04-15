"use client";

import { useEffect } from "react";
import { AlertTriangle, Home, RefreshCcw } from "lucide-react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service like Sentry or console for now
    console.error("Global App Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-red-500/5 overflow-hidden border border-red-100">
        <div className="p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <AlertTriangle size={40} className="text-red-500" />
          </div>
          
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">Oops! Something went wrong.</h1>
            <p className="text-slate-500 mt-2 text-sm">
              We encountered an unexpected UI error. Our technical team has been notified.
            </p>
          </div>

          {process.env.NODE_ENV === "development" && (
            <div className="bg-red-50 p-4 rounded-xl text-left border border-red-100 overflow-auto max-h-40">
              <p className="text-xs font-mono text-red-600 font-bold whitespace-pre-wrap">{error.message}</p>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={() => reset()}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white font-bold text-sm py-3 rounded-xl hover:bg-slate-800 transition-colors"
            >
              <RefreshCcw size={16} /> Try Again
            </button>
            <Link
              href="/"
              className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-700 font-bold text-sm py-3 rounded-xl hover:bg-slate-200 transition-colors"
            >
              <Home size={16} /> Go Back Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
