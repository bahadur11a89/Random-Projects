"use client";
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLogoutUserMutation, useGetUserQuery } from '@/lib/services/auth';
import { useState } from 'react';
import Cookies from 'js-cookie';

const UserSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [logoutUser] = useLogoutUserMutation();
  const { data } = useGetUserQuery();
  const [loggingOut, setLoggingOut] = useState(false);

  const user = data?.user || {};

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logoutUser();
      Cookies.remove('is_auth');
      Cookies.remove('accessToken');
      Cookies.remove('refreshToken');
      router.push('/');
    } catch (error) {
      console.error("Logout failed:", error);
      router.push('/');
    } finally {
      setLoggingOut(false);
    }
  };

  const menuItems = [
    {
      label: "My Profile",
      href: "/user/profile",
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      ),
    },
    {
      label: "Change Password",
      href: "/user/change-password",
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full justify-between p-4 sm:p-6">
      
      {/* Top Section */}
      <div>
        
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-md border border-indigo-500/30 group-hover:scale-105 transition-transform">
              <img src="/logo.png" alt="AuthVault Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-base font-bold bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
              AuthVault
            </span>
          </Link>

          <Link
            href="/"
            className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded-md hover:bg-slate-900 transition-colors"
          >
            ← Home
          </Link>
        </div>

        {/* User Mini Profile */}
        <div className="mb-6 p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-sm">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white truncate">
              {user?.name || "Loading..."}
            </p>
            <p className="text-xs text-slate-400 truncate">
              {user?.email || "Authenticated User"}
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-indigo-600/15 text-indigo-400 border border-indigo-500/30 shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/60"
                }`}
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {item.icon}
                </svg>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

      </div>

      {/* Bottom Section (Logout) */}
      <div className="pt-6 border-t border-slate-800 mt-6">
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
        >
          {loggingOut ? (
            <span>Logging out...</span>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Sign Out</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
};

export default UserSidebar;