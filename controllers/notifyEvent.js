import { sendViaVonage } from "../helpers/sendViaVonage.js";
import { getTemplate } from "../helpers/getTemplate.js";
import { logMessage } from "../helpers/logger.js";

export const notifyEvent = async (req, res) => {
  try {
    const { phone, event, coin, value, message } = req.body;
    if (!phone || !event)
      return res.status(400).json({ error: "Phone and event are required" });

    const msg = getTemplate(event, { coin, value, message });
    const response = await sendViaVonage(phone, msg);

    logMessage(phone, msg, "SENT");

    res.status(200).json({
      success: true,
      message: "Notification sent successfully",
      response
    });
  } catch (error) {
    logMessage(req.body.phone, "Notification failed", "FAILED");
    res.status(500).json({ success: false, error: "Failed to send alert" });
  }
};
