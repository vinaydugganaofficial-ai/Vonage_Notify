import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

export async function sendViaVonage(phone, message) {
  const url = "https://messages-sandbox.nexmo.com/v1/messages";

  const payload = {
    from: process.env.VONAGE_WHATSAPP_NUMBER,
    to: phone,
    message_type: "text",
    text: message,
    channel: "whatsapp"
  };

  const auth = Buffer.from(`${process.env.VONAGE_API_KEY}:${process.env.VONAGE_API_SECRET}`).toString("base64");

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${auth}`,
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  console.log("Vonage response:", data);
  return data;
}
