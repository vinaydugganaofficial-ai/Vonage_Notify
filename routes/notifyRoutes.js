import express from "express";
import { notifyEvent } from "../controllers/notifyEvent.js";

const router = express.Router();
router.post("/event", notifyEvent);

export default router;
