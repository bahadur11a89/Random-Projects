"use client";
import { useGetUserQuery } from "@/lib/services/auth";
import { useEffect, useState } from "react";
import Link from "next/link";
import Cookies from "js-cookie";

const Profile = () => {
  const [user, setUser] = useState({});
  const { data, isSuccess, isLoading, refetch } = useGetUserQuery();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (data && isSuccess && data.user) {
      setUser(data.user);
    }
  }, [data, isSuccess]);

  const copyUserId = () => {
    if (user?._id) {
      navigator.clipboard.writeText(user._id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-slate-900 rounded-lg w-48"></div>
        <div className="h-64 bg-slate-900/60 rounded-3xl border border-slate-800"></div>
        <div className="h-48 bg-slate-900/60 rounded-3xl border border-slate-800"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            User Profile & Security
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your account credentials, security tokens, and authentication status.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:text-white transition-all shadow-sm self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Main Profile Card */}
      <div className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-800 shadow-2xl relative overflow-hidden">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-8 border-b border-slate-800/80">
          
          {/* Avatar */}
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-1 shadow-lg shadow-indigo-500/20 flex-shrink-0">
            <div className="w-full h-full bg-slate-950 rounded-[20px] flex items-center justify-center text-2xl font-black text-white">
              {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
          </div>

          {/* User Basic Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-white truncate">
                {user?.name || "Anonymous User"}
              </h2>
              {user?.is_verified ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Email Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Pending Verification
                </span>
              )}

              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase">
                {user?.roles?.[0] || "User"}
              </span>
            </div>

            <p className="text-sm text-slate-400 mt-1">
              {user?.email || "No email address"}
            </p>
          </div>

          <Link
            href="/user/change-password"
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02]"
          >
            Change Password
          </Link>
        </div>

        {/* User Account Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
          
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              User ID
            </span>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-200 truncate mr-2">
                {user?._id || "N/A"}
              </span>
              <button
                onClick={copyUserId}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium px-2 py-1 rounded bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Account Status
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-semibold text-slate-200">Active & Protected</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Authentication Method
            </span>
            <span className="text-xs font-semibold text-slate-200">
              Passport.js JWT + HTTP-Only Cookies
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Token Auto-Refresh
            </span>
            <span className="text-xs font-semibold text-emerald-400">
              Enabled (Silent Background Renewal)
            </span>
          </div>

        </div>

      </div>

      {/* Security Architecture Box */}
      <div className="p-6 sm:p-8 rounded-3xl glass-card border border-indigo-500/20 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Active Session Protection</h3>
            <p className="text-xs text-slate-400">Security details for this authenticated session</p>
          </div>
        </div>

        <div className="space-y-3 text-xs text-slate-300">
          <p className="leading-relaxed">
            • <strong>Access Token</strong>: Stored securely in an HTTP-Only cookie, verified by Passport JWT strategy on every protected endpoint request.
          </p>
          <p className="leading-relaxed">
            • <strong>Refresh Token</strong>: Persisted in MongoDB and HTTP-Only cookie. If your access token expires, the backend middleware automatically issues new tokens without prompting you to log in again.
          </p>
          <p className="leading-relaxed">
            • <strong>Next.js Edge Middleware</strong>: Inspects cookies before rendering protected routes to prevent unauthenticated access or route flashing.
          </p>
        </div>
      </div>

    </div>
  );
};

export default Profile;