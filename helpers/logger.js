// export function logMessage(phone, message, status) {
//   console.log(`[${new Date().toISOString()}] -> ${phone} : ${message} [${status}]`);
// }

import fs from "fs";
import path from "path";

const logFile = path.join(process.cwd(), "logs.txt");

export function logMessage(phone, message, status) {
  const logEntry = `[${new Date().toISOString()}] -> ${phone} : ${message} [${status}]\n`;
  fs.appendFileSync(logFile, logEntry);
  console.log(logEntry.trim());
}

