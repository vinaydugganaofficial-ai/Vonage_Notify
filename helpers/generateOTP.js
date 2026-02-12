// export function generateOTP(length = 6) {
//   return Math.floor(Math.random() * Math.pow(10, length))
//     .toString()
//     .padStart(length, "0");
// }

export function generateOTP(length = 6) {
  return Math.floor(100000 + Math.random() * 900000).toString().slice(0, length);
}
