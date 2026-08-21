"use client";
import Link from "next/link";
import { useFormik } from "formik";
import { verifyEmailSchema } from "@/validation/schemas";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useVerifyEmailMutation } from "@/lib/services/auth";

const initialValues = {
  email: "",
  otp: "",
};

const VerifyEmail = () => {
  const [serverErrorMessage, setServerErrorMessage] = useState("");
  const [serverSuccessMessage, setServerSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [verifyEmailMutation] = useVerifyEmailMutation();

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useFormik({
    initialValues,
    validationSchema: verifyEmailSchema,
    onSubmit: async (values, action) => {
      setLoading(true);
      setServerErrorMessage("");
      setServerSuccessMessage("");
      try {
        const response = await verifyEmailMutation(values);
        if (response.data && response.data.status === "success") {
          setServerSuccessMessage(response.data.message || "Email verified successfully! Redirecting to login...");
          setServerErrorMessage("");
          action.resetForm();
          setTimeout(() => {
            router.push("/account/login");
          }, 1200);
        } else if (response.error && response.error.data) {
          setServerErrorMessage(response.error.data.message || "Invalid or expired OTP. Please try again.");
          setLoading(false);
        } else {
          setServerErrorMessage("Unable to verify OTP. Please try again.");
          setLoading(false);
        }
      } catch (error) {
        setServerErrorMessage("Connection error during verification.");
        setLoading(false);
      }
    },
  });

  return (
    <div className="w-full max-w-md">
      <div className="p-8 rounded-3xl glass-card border border-slate-800 shadow-2xl">
        
        {/* Header with Logo */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg shadow-emerald-500/25 border border-emerald-500/30">
              <img src="/logo.png" alt="AuthVault Logo" className="w-full h-full object-cover" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Verify Your Email</h2>
          <p className="text-sm text-slate-400 mt-1">
            Enter the 6-digit OTP sent to your email address (Valid for 15 mins).
          </p>
        </div>

        {/* Server Feedback */}
        {serverSuccessMessage && (
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-2.5">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{serverSuccessMessage}</span>
          </div>
        )}

        {serverErrorMessage && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-2.5">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{serverErrorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Registered Email
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <input
                type="email"
                id="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm placeholder:text-slate-500"
                placeholder="name@example.com"
              />
            </div>
            {touched.email && errors.email && (
              <p className="mt-1 text-xs text-rose-400 font-medium">{errors.email}</p>
            )}
          </div>

          {/* OTP Input */}
          <div>
            <label htmlFor="otp" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              6-Digit OTP Code
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </div>
              <input
                type="text"
                id="otp"
                name="otp"
                maxLength={6}
                value={values.otp}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm font-mono tracking-widest text-center placeholder:tracking-normal placeholder:text-slate-500"
                placeholder="123456"
              />
            </div>
            {touched.otp && errors.otp && (
              <p className="mt-1 text-xs text-rose-400 font-medium">{errors.otp}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-lg shadow-emerald-600/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                </svg>
                <span>Verifying Code...</span>
              </>
            ) : (
              <span>Verify & Activate Account</span>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          Already verified?{" "}
          <Link href="/account/login" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
            Proceed to Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default VerifyEmail;