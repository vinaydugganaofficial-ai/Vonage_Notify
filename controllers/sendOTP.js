import { generateOTP } from "../helpers/generateOTP.js";
import { sendViaVonage } from "../helpers/sendViaVonage.js";
import { getTemplate } from "../helpers/getTemplate.js";
import { logMessage } from "../helpers/logger.js";

const otpStore = {}; // demo memory store

export const sendOTP = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: "Phone number required" });

    const otp = generateOTP();
    otpStore[phone] = { otp, expiresAt: Date.now() + 2 * 60 * 1000 };

    const message = getTemplate("otp", { otp });
    const response = await sendViaVonage(phone, message);

    logMessage(phone, message, "SENT");

    res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      response
    });
  } catch (error) {
    logMessage(req.body.phone, "OTP failed", "FAILED");
    res.status(500).json({ success: false, error: "Failed to send OTP" });
  }
};
