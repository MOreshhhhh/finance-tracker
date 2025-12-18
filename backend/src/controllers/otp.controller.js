import OTP from "../models/otp.model.js";
import { generateOTP, hashOTP } from "../utils/otp.util.js";
import { sendEmail } from "../utils/email.util.js";

export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    await OTP.deleteMany({ email });

    const otp = generateOTP();
    const hashedOTP = await hashOTP(otp);

    await OTP.create({
      email,
      otp: hashedOTP,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    });

  
    await sendEmail({
      to: email,
      subject: "Your OTP for Finance Tracker",
      html: `
        <p>Your OTP is:</p>
        <h2>${otp}</h2>
        <p>This OTP will expire in 5 minutes.</p>
      `
    });

    // Dev only fallback
    if (process.env.NODE_ENV !== "production") {
      console.log("OTP for", email, "is:", otp);
    }

    res.json({ message: "OTP sent successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to send OTP" });
  }
};
