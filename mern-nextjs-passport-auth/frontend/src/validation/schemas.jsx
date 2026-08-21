import * as Yup from "yup";

export const registerSchema = Yup.object({
  name: Yup.string().trim().required("Full name is required").min(2, "Name must be at least 2 characters"),
  email: Yup.string().trim().required("Email is required").email("Invalid email format"),
  password: Yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
  password_confirmation: Yup.string().required("Confirm Password is required").oneOf([Yup.ref("password")], "Passwords do not match"),
});

export const loginSchema = Yup.object({
  email: Yup.string().trim().required("Email is required").email("Invalid email format"),
  password: Yup.string().required("Password is required"),
});

export const resetPasswordLinkSchema = Yup.object({
  email: Yup.string().trim().required("Email is required").email("Invalid email format"),
});

export const resetPasswordSchema = Yup.object({
  password: Yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
  password_confirmation: Yup.string().required("Confirm password is required").oneOf([Yup.ref("password")], "Passwords do not match"),
});

export const verifyEmailSchema = Yup.object({
  email: Yup.string().trim().required("Email is required").email("Invalid email format"),
  otp: Yup.string().trim().required("OTP is required").length(6, "OTP must be exactly 6 digits"),
});

export const changePasswordSchema = Yup.object({
  password: Yup.string().required("New Password is required").min(6, "Password must be at least 6 characters"),
  password_confirmation: Yup.string().required("Confirm new password is required").oneOf([Yup.ref("password")], "Passwords do not match"),
});