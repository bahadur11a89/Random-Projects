import transporter from "../config/emailConfig.js";
import EmailVerificationModel from "../models/EmailVerification.js";

const sendEmailVerificationOTP = async (req, user) => {
  try {
    // Generate a secure 6-digit OTP code
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Save or update OTP in Database
    await EmailVerificationModel.deleteMany({ userId: user._id });
    await new EmailVerificationModel({ userId: user._id, otp: otp }).save();

    // Log to console for development/testing visibility
    console.log(`\n========================================`);
    console.log(`🔐 [AuthVault] OTP for ${user.email}: ${otp}`);
    console.log(`========================================\n`);

    // OTP Verification Link
    const otpVerificationLink = `${process.env.FRONTEND_HOST || 'http://localhost:3000'}/account/verify-email`;

    try {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || 'no-reply@authvault.local',
        to: user.email,
        subject: "OTP - Verify your AuthVault account",
        html: `
          <div style="font-family: sans-serif; max-width: 500px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
            <h2 style="color: #4f46e5;">AuthVault Email Verification</h2>
            <p>Dear ${user.name},</p>
            <p>Thank you for signing up. Please enter the following 6-digit One-Time Password (OTP) to activate your account:</p>
            <div style="background-color: #f1f5f9; padding: 15px; text-align: center; border-radius: 8px; font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #1e293b;">
              ${otp}
            </div>
            <p style="margin-top: 15px; font-size: 13px; color: #64748b;">This OTP is valid for 15 minutes. If you did not request this, please ignore this email.</p>
            <p><a href="${otpVerificationLink}" style="color: #4f46e5; font-weight: bold;">Click here to enter OTP on website</a></p>
          </div>
        `,
      });
    } catch (mailError) {
      console.warn(`⚠️ [Email Warning]: Failed to send email via SMTP: ${mailError.message}`);
      console.warn(`💡 Use the console OTP above to complete verification during testing.`);
    }

    return otp;
  } catch (error) {
    console.error("Error in sendEmailVerificationOTP:", error);
    throw error;
  }
};

export default sendEmailVerificationOTP;