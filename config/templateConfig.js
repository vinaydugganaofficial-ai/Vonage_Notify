export const templates = {
  otp: (otp) => `Your OTP is ${otp}. It expires in 2 minutes.`,
  price_drop: (coin, value) => ` ${coin} price dropped to $${value}. Check your portfolio now!`,
  liquidation: (coin) => ` Your ${coin} position was liquidated. Please review immediately.`,
  generic_alert: (msg) => ` ${msg}`
};
