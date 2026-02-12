import { Vonage } from "@vonage/server-sdk";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const vonage = new Vonage({
  apiKey: process.env.VONAGE_API_KEY,
  apiSecret: process.env.VONAGE_API_SECRET,
  applicationId: process.env.VONAGE_APPLICATION_ID,
  privateKey: fs.readFileSync(process.env.VONAGE_PRIVATE_KEY_PATH)
});

export default vonage;
