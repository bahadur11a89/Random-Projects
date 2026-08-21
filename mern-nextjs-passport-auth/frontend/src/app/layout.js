import "./globals.css";
import StoreProvider from "./StoreProvider";

export const metadata = {
  title: "AuthVault | Enterprise MERN & Next.js Passport Auth Hub",
  description: "Production-grade Authentication System with JWT Dual-Tokens, Google OAuth 2.0, Nodemailer OTP, and Auto Token Refresh.",
  keywords: ["MERN", "Next.js 14", "Passport.js", "JWT Authentication", "Google OAuth", "OTP Verification"],
  authors: [{ name: "AuthVault Team" }],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
