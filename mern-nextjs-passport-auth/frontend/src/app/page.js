import Navbar from "@/components/Navbar";
import Link from "next/link";

const Home = () => {
  const features = [
    {
      title: "Dual-Token JWT Security",
      desc: "Short-lived Access Token for safe API requests paired with DB-backed Refresh Token stored in HTTP-Only cookies.",
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      ),
      color: "from-blue-500 to-indigo-500",
      badge: "JWT + Cookies",
    },
    {
      title: "Google OAuth 2.0 SSO",
      desc: "One-click seamless authentication with Google using Passport.js GoogleStrategy with automated user provisioning.",
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      ),
      color: "from-amber-500 to-rose-500",
      badge: "OAuth 2.0",
    },
    {
      title: "Email OTP Verification",
      desc: "15-minute expiring cryptographic OTP verification powered by Nodemailer before accounts are activated.",
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      ),
      color: "from-emerald-500 to-teal-500",
      badge: "Nodemailer OTP",
    },
    {
      title: "Silent Auto-Token Refresh",
      desc: "Smart backend middleware silently re-issues access tokens before expiration without disturbing user experience.",
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      ),
      color: "from-purple-500 to-pink-500",
      badge: "Middleware",
    },
    {
      title: "Next.js Edge Middleware",
      desc: "Protects dashboard routes on the Edge and seamlessly redirects unauthorized requests to the login portal.",
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      ),
      color: "from-cyan-500 to-blue-600",
      badge: "Next.js 14",
    },
    {
      title: "Secure Password Reset",
      desc: "Tamper-proof HMAC signed reset tokens emailed to users with time expiration and instant invalidation on use.",
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      ),
      color: "from-violet-500 to-indigo-600",
      badge: "Signed Links",
    },
  ];

  const steps = [
    { num: "01", title: "Registration", desc: "User inputs name, email & password; OTP is dispatched to email." },
    { num: "02", title: "OTP Verification", desc: "User verifies 6-digit OTP code within 15 minutes to activate account." },
    { num: "03", title: "Dual Token Issuance", desc: "Access token (15m) & Refresh token (5d) are issued into HTTP-only cookies." },
    { num: "04", title: "Protected Access", desc: "Access `/user/profile` with automatic background token refresh." },
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      
      {/* Background Orbs */}
      <div className="glow-mesh">
        <div className="glow-orb-1"></div>
        <div className="glow-orb-2"></div>
      </div>

      <Navbar />

      <main className="relative z-10">
        
        {/* HERO SECTION */}
        <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          
          {/* AuthVault Glowing Logo Emblem */}
          <div className="flex justify-center mb-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                <img src="/logo.png" alt="AuthVault Official Logo" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-6 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
            Production Ready Full-Stack Auth System
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Enterprise Authentication <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Engine for MERN & Next.js
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400 mb-10 leading-relaxed">
            A comprehensive, battle-tested boilerplate featuring <strong>Passport.js</strong>, <strong>JWT Double-Token lifecycle</strong>, 
            <strong>Google OAuth 2.0</strong>, <strong>Nodemailer OTP verification</strong>, and <strong>Edge Middleware protection</strong>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Link
              href="/account/register"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Get Started Free →
            </Link>

            <Link
              href="/account/login"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-slate-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/60 hover:text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Live Demo Login
            </Link>
          </div>

          {/* Quick Stats Badges */}
          <div className="mt-14 pt-8 border-t border-slate-800/60 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-center">
            <div className="p-4 rounded-xl glass-card">
              <div className="text-2xl font-bold text-indigo-400">Next.js 14</div>
              <div className="text-xs text-slate-400 mt-1">App Router + RTK Query</div>
            </div>
            <div className="p-4 rounded-xl glass-card">
              <div className="text-2xl font-bold text-purple-400">Passport.js</div>
              <div className="text-xs text-slate-400 mt-1">JWT + Google OAuth2</div>
            </div>
            <div className="p-4 rounded-xl glass-card">
              <div className="text-2xl font-bold text-emerald-400">Dual Token</div>
              <div className="text-xs text-slate-400 mt-1">Access + Refresh Cookies</div>
            </div>
            <div className="p-4 rounded-xl glass-card">
              <div className="text-2xl font-bold text-pink-400">100% Secure</div>
              <div className="text-xs text-slate-400 mt-1">Nodemailer OTP + BCrypt</div>
            </div>
          </div>

        </section>


        {/* AUTHENTICATION LIFECYCLE STEPS */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              How The Authentication Pipeline Works
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
              End-to-end secure flow protecting user credentials, validating email ownership, and keeping sessions active safely.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="relative p-6 rounded-2xl glass-card glass-card-hover group">
                <div className="text-3xl font-black text-slate-700 group-hover:text-indigo-400/50 transition-colors mb-3">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>


        {/* FEATURE CARDS GRID */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Engineered for Production Reliability
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
              Every critical security feature built with industry best practices and clean modular architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl glass-card glass-card-hover flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feature.color} p-0.5 shadow-md flex items-center justify-center`}>
                      <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {feature.icon}
                        </svg>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700/50">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* API SPECIFICATION QUICK REFERENCE */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="p-8 rounded-3xl glass-card border border-indigo-500/20 relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
                  REST API Endpoints
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-4 mb-4">
                  Fully Documented Backend API
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Ready to plug into any mobile app or frontend framework with standard REST JSON payloads, cookie-based authentication, and structured error responses.
                </p>
                
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/account/register"
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md transition-all"
                  >
                    Test Registration
                  </Link>
                  <Link
                    href="/account/login"
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-all"
                  >
                    Test Login
                  </Link>
                </div>
              </div>

              <div className="space-y-2.5 font-mono text-xs bg-slate-950/90 p-5 rounded-2xl border border-slate-800 shadow-2xl">
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <span className="text-emerald-400 font-bold">POST</span>
                  <span className="text-slate-300">/api/user/register</span>
                  <span className="text-slate-500">Create account & send OTP</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <span className="text-emerald-400 font-bold">POST</span>
                  <span className="text-slate-300">/api/user/verify-email</span>
                  <span className="text-slate-500">Validate 6-digit OTP</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <span className="text-emerald-400 font-bold">POST</span>
                  <span className="text-slate-300">/api/user/login</span>
                  <span className="text-slate-500">Issue Access + Refresh Tokens</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <span className="text-blue-400 font-bold">GET</span>
                  <span className="text-slate-300">/api/user/me</span>
                  <span className="text-slate-500">Protected user profile (JWT)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <span className="text-amber-400 font-bold">GET</span>
                  <span className="text-slate-300">/auth/google</span>
                  <span className="text-slate-500">Passport Google OAuth2</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-slate-950/90 py-10 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl overflow-hidden border border-indigo-500/30 shadow-md">
              <img src="/logo.png" alt="AuthVault Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-base font-bold text-white tracking-tight">AuthVault</span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400 font-medium">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/account/login" className="hover:text-white transition-colors">Login</Link>
            <Link href="/account/register" className="hover:text-white transition-colors">Register</Link>
            <Link href="/user/profile" className="hover:text-white transition-colors">Dashboard</Link>
          </div>

          <p className="font-medium text-slate-400 max-w-md">
            Production-ready MERN & Next.js 14 Passport.js Authentication Engine.
          </p>

          <p className="text-slate-600">© {new Date().getFullYear()} AuthVault. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;