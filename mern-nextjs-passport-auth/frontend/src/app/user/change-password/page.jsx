"use client";
import { useFormik } from "formik";
import { changePasswordSchema } from "@/validation/schemas";
import { useChangePasswordMutation } from "@/lib/services/auth";
import { useState } from "react";

const initialValues = {
  password: "",
  password_confirmation: "",
};

const ChangePassword = () => {
  const [serverErrorMessage, setServerErrorMessage] = useState("");
  const [serverSuccessMessage, setServerSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [changePasswordMutation] = useChangePasswordMutation();

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useFormik({
    initialValues,
    validationSchema: changePasswordSchema,
    onSubmit: async (values, action) => {
      setLoading(true);
      setServerErrorMessage("");
      setServerSuccessMessage("");
      try {
        const response = await changePasswordMutation(values);
        if (response.data && response.data.status === "success") {
          setServerSuccessMessage(response.data.message || "Password changed successfully!");
          setServerErrorMessage("");
          action.resetForm();
          setLoading(false);
        } else if (response.error && response.error.data) {
          setServerErrorMessage(response.error.data.message || "Unable to update password.");
          setLoading(false);
        } else {
          setServerErrorMessage("An unexpected error occurred.");
          setLoading(false);
        }
      } catch (error) {
        setServerErrorMessage("Connection error while updating password.");
        setLoading(false);
      }
    },
  });

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Change Password
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Ensure your account is using a long, random password to stay secure.
        </p>
      </div>

      {/* Main Form Card */}
      <div className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-800 shadow-2xl">
        
        {/* Server Feedback */}
        {serverSuccessMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-2.5">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{serverSuccessMessage}</span>
          </div>
        )}

        {serverErrorMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-2.5">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{serverErrorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
          
          {/* New Password */}
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              New Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl glass-input text-sm placeholder:text-slate-500"
                placeholder="Enter new password (min. 6 chars)"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200"
              >
                {showPassword ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
            {touched.password && errors.password && (
              <p className="mt-1.5 text-xs text-rose-400 font-medium">{errors.password}</p>
            )}
          </div>

          {/* Confirm New Password */}
          <div>
            <label htmlFor="password_confirmation" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Confirm New Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <input
                type={showPassword ? "text" : "password"}
                id="password_confirmation"
                name="password_confirmation"
                value={values.password_confirmation}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm placeholder:text-slate-500"
                placeholder="Re-enter new password"
              />
            </div>
            {touched.password_confirmation && errors.password_confirmation && (
              <p className="mt-1.5 text-xs text-rose-400 font-medium">{errors.password_confirmation}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-600/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 flex items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                </svg>
                <span>Saving...</span>
              </>
            ) : (
              <span>Update Password</span>
            )}
          </button>

        </form>

      </div>

      {/* Security Checklist */}
      <div className="p-6 rounded-3xl glass-card border border-slate-800">
        <h4 className="text-sm font-semibold text-white mb-2">Password Security Recommendations</h4>
        <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
          <li>Use at least 6-8 characters with a mix of letters, numbers, and symbols.</li>
          <li>Avoid reusing passwords used on other websites.</li>
          <li>Never share your password or OTP tokens with anyone.</li>
        </ul>
      </div>

    </div>
  );
};

export default ChangePassword;