import express from "express";
import dotenv from "dotenv";
import otpRoutes from "./routes/otpRoutes.js";
import notifyRoutes from "./routes/notifyRoutes.js";
dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/otp", otpRoutes);
app.use("/api/notify", notifyRoutes);

app.get("/", (req, res) => {
  res.send("Notification Service Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
