import { templates } from "../config/templateConfig.js";

export function getTemplate(event, data) {
  switch (event) {
    case "otp":
      return templates.otp(data.otp);
    case "price_drop":
      return templates.price_drop(data.coin, data.value);
    case "liquidation":
      return templates.liquidation(data.coin);
    default:
      return templates.generic_alert(data.message);
  }
}
